# backend/core/admin.py
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser

@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    list_display = UserAdmin.list_display + ("email",)

    def get_fieldsets(self, request, obj=None):
        fieldsets = super().get_fieldsets(request, obj)
        new_fieldsets = []
        for name, opts in fieldsets:
            fields = tuple(f for f in opts.get("fields", ()) if f != "email")
            new_fieldsets.append((name, {**opts, "fields": fields}))
        new_fieldsets.append((None, {"fields": ("email",)}))
        return new_fieldsets

    def get_add_fieldsets(self, request):
        add_fieldsets = super().get_add_fieldsets(request)
        new_add_fieldsets = []
        for name, opts in add_fieldsets:
            fields = tuple(f for f in opts.get("fields", ()) if f != "email")
            new_add_fieldsets.append((name, {**opts, "fields": fields}))
        new_add_fieldsets.append((None, {"fields": ("email",)}))
        return new_add_fieldsets