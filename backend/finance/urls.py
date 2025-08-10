from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    CategoryViewSet, 
    TransactionViewSet, 
    RegisterView, 
    LoginView,
    MonthlySummaryView, 
    ReminderViewSet,
    DashboardSummaryView,
    ExportCSVView,
    ExportPDFView
)

router = DefaultRouter()
router.register(r'categories', CategoryViewSet, basename='category')
router.register(r'transactions', TransactionViewSet, basename='transaction')
router.register(r'reminders', ReminderViewSet, basename='reminder')

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/login/', LoginView.as_view(), name='login'),
    path('', include(router.urls)),
    path('dashboard/summary/', DashboardSummaryView.as_view(), name='dashboard-summary'),
    path('reports/monthly/', MonthlySummaryView.as_view(), name='monthly-summary'),
    path('transactions/export/csv/', ExportCSVView.as_view(), name='export-csv'),
    path('transactions/export/pdf/', ExportPDFView.as_view(), name='export-pdf'),
]