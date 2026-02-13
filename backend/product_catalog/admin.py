from django.contrib import admin

from .models import (
    Brand,
    Cart,
    CartItem,
    Category,
    Collection,
    Event,
    Order,
    OrderItem,
    Product,
    Season,
    Sex,
)


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "price", "stock", "created_at")
    list_filter = ["created_at"]
    search_fields = ["name"]


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("id", "name")
    list_filter = ["name"]
    search_fields = ["name"]


@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
    list_display = ("id", "name")
    list_filter = ["name"]
    search_fields = ["name"]


@admin.register(Collection)
class CollectionAdmin(admin.ModelAdmin):
    list_display = ("id", "name")
    list_filter = ["name"]
    search_fields = ["name"]


@admin.register(Sex)
class SexAdmin(admin.ModelAdmin):
    list_display = ("id", "name")
    list_filter = ["name"]
    search_fields = ["name"]


@admin.register(Season)
class SeasonAdmin(admin.ModelAdmin):
    list_display = ("id", "name")
    list_filter = ["name"]
    search_fields = ["name"]


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ("id", "name")
    list_filter = ["name"]
    search_fields = ["name"]


@admin.register(Cart)
class CartAdmin(admin.ModelAdmin):
    list_display = ("id", "session_key", "created", "total_items", "total_price")
    search_fields = ["session_key"]


@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ("id", "cart", "product", "quantity", "price_at_time", "line_total")
    list_select_related = ("cart", "product")


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ("product", "product_name", "price", "quantity", "line_total")


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("id", "status", "email", "phone", "total", "created_at")
    list_filter = ("status", "created_at")
    search_fields = ("email", "phone", "first_name", "last_name")
    inlines = [OrderItemInline]

