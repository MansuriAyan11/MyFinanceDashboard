# backend/reminders/admin.py
from django.contrib import admin
from .models import Reminder

@admin.register(Reminder)
class ReminderAdmin(admin.ModelAdmin):
    list_display = ('user', 'title', 'amount', 'frequency', 'start_date', 'active')
    list_filter = ('frequency', 'active', 'user')
    search_fields = ('title',)
    date_hierarchy = 'start_date'
    autocomplete_fields = ('user',)