from django.db.models import Sum, Q
from rest_framework import viewsets, generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from datetime import datetime, timedelta
from django.http import HttpResponse
import csv
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter

from .models import Transaction, Category
from .serializers import TransactionSerializer, CategorySerializer


class TransactionViewSet(viewsets.ModelViewSet):
    queryset = Transaction.objects.all()
    serializer_class = TransactionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        queryset = Transaction.objects.filter(user=user)
        month = self.request.query_params.get("month")
        if month:
            queryset = queryset.filter(date__month=month)
        year = self.request.query_params.get("year")
        if year:
            queryset = queryset.filter(date__year=year)
        
        is_recurring = self.request.query_params.get("is_recurring")
        if is_recurring:
            queryset = queryset.filter(is_recurring=is_recurring.lower() == 'true')
            
        return queryset

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return self.queryset.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class MonthlySummaryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        year = request.query_params.get('year')
        if not year:
            return Response({"error": "Year is required"}, status=400)
        
        start_date = datetime(int(year), 1, 1)
        end_date = datetime(int(year), 12, 31)

        summary_data = Transaction.objects.filter(
            user=request.user,
            date__range=[start_date, end_date]
        ).extra({'month': 'strftime("%%m", date)'}).values('month').annotate(
            income=Sum('amount', filter=Q(type='income')),
            expense=Sum('amount', filter=Q(type='expense')),
        ).order_by('month')

        results = []
        for item in summary_data:
            month_name = datetime.strptime(item['month'], '%m').strftime('%b')
            income = item['income'] if item['income'] is not None else 0
            expense = item['expense'] if item['expense'] is not None else 0
            results.append({
                'month': month_name,
                'Income': income,
                'Expense': expense,
            })

        return Response(results)


class DashboardSummaryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        month = request.query_params.get('month')
        year = request.query_params.get('year')

        if not month or not year:
            return Response({"error": "Month and year are required"}, status=400)

        try:
            month = int(month)
            year = int(year)
        except (ValueError, TypeError):
            return Response({"error": "Invalid month or year format"}, status=400)

        transactions = Transaction.objects.filter(
            user=request.user,
            date__year=year,
            date__month=month
        )

        income_sum = transactions.filter(type='income').aggregate(Sum('amount'))['amount__sum'] or 0
        expenses_sum = transactions.filter(type='expense').aggregate(Sum('amount'))['amount__sum'] or 0

        summary = {
            'income': income_sum,
            'expenses': expenses_sum,
            'balance': income_sum - expenses_sum,
        }

        return Response(summary)


class ExportCSVView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        queryset = Transaction.objects.filter(user=request.user).order_by('-date')
        
        response = HttpResponse(content_type='text/csv')
        response['Content-Disposition'] = 'attachment; filename="transactions.csv"'

        writer = csv.writer(response)
        writer.writerow(['Date', 'Description', 'Amount', 'Type', 'Category'])

        for transaction in queryset:
            writer.writerow([
                transaction.date,
                transaction.description,
                transaction.amount,
                transaction.type,
                transaction.category.name if transaction.category else '',
            ])

        return response


class ExportPDFView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        queryset = Transaction.objects.filter(user=request.user).order_by('-date')

        response = HttpResponse(content_type='application/pdf')
        response['Content-Disposition'] = 'attachment; filename="transactions.pdf"'

        p = canvas.Canvas(response, pagesize=letter)
        p.drawString(100, 750, "Transaction Report")

        y_position = 730
        for transaction in queryset:
            p.drawString(100, y_position, f"{transaction.date} | {transaction.description} | {transaction.amount} | {transaction.type}")
            y_position -= 20
            if y_position < 100:
                p.showPage()
                y_position = 750

        p.save()
        return response