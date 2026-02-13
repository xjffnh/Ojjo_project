from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    ordering = ("email",)
    list_display = (
        "email",
        "phone",
        "first_name",
        "last_name",
        "is_staff",
        "is_active",
    )
    list_filter = ("is_staff", "is_active", "groups")
    search_fields = ("email", "phone", "first_name", "last_name")
    
    fieldsets = (
        (None, {"fields": ("email", "password")}),
        ("Персональные данные", {
            "fields": ("first_name", "last_name", "middle_name", "phone", "avatar")
        }),
        ("Права доступа", {
            "fields": ("is_active", "is_staff", "is_superuser", "groups", "user_permissions")
        }),
        ("Даты",{
            "fields": ("last_login", "created_at")}),
    )
    
    add_fieldsets = (
        (None, {
            "classes": ("wide",),
            "fields": (
                "email",
                "phone",
                "password1",
                "password2",
                "is_staff",
                "is_superuser",
            ),
        }),
    )
    
    readonly_fields = ("created_at", "last_login")