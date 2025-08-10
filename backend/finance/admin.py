# backend/finance/admin.py
from django.contrib import admin
from .models import Category, Transaction

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'type', 'user')
    search_fields = ('name',)
    list_filter = ('type', 'user')

@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ('user', 'date', 'amount', 'type', 'category', 'description')
    list_filter = ('type', 'category', 'date', 'user')
    search_fields = ('description', 'category__name')
    date_hierarchy = 'date'
    raw_id_fields = ('category',)
    autocomplete_fields = ('user',)