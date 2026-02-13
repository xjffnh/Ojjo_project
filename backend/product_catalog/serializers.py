from rest_framework import serializers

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


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = "__all__"


class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = "__all__"


class CollectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Collection
        fields = "__all__"


class SexSerializer(serializers.ModelSerializer):
    class Meta:
        model = Sex
        fields = "__all__"


class SeasonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Season
        fields = "__all__"


class EventSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = "__all__"


class ProductSerializer(serializers.ModelSerializer):
    price_with_discount = serializers.ReadOnlyField()

    class Meta:
        model = Product
        fields = "__all__"


class CartItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source="product.name", read_only=True)
    price = serializers.DecimalField(source="price_at_time", max_digits=10, decimal_places=2, read_only=True)
    image = serializers.ImageField(source="product.image", read_only=True)
    line_total = serializers.ReadOnlyField()

    class Meta:
        model = CartItem
        fields = ["id", "product", "product_name", "price", "image", "quantity", "line_total"]


class CartSerializer(serializers.ModelSerializer):
    items = serializers.SerializerMethodField()
    total_price = serializers.ReadOnlyField()
    total_items = serializers.ReadOnlyField()

    class Meta:
        model = Cart
        fields = ["id", "session_key", "items", "total_items", "total_price"]

    def get_items(self, obj):
        items_qs = obj.items.select_related("product").order_by("id")
        return CartItemSerializer(items_qs, many=True, context=self.context).data


class OrderItemSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(source="product.image", read_only=True)
    line_total = serializers.ReadOnlyField()

    class Meta:
        model = OrderItem
        fields = ["id", "product", "product_name", "price", "image", "quantity", "line_total"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "user",
            "session_key",
            "email",
            "phone",
            "first_name",
            "last_name",
            "comment",
            "delivery_address",
            "status",
            "subtotal",
            "total",
            "items",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["status", "subtotal", "total", "user", "session_key", "created_at", "updated_at"]


class OrderSummarySerializer(serializers.ModelSerializer):
    items_count = serializers.IntegerField(source="items.count", read_only=True)

    class Meta:
        model = Order
        fields = ["id", "status", "total", "created_at", "items_count"]


class OrderCreateSerializer(serializers.Serializer):
    email = serializers.EmailField()
    phone = serializers.CharField(max_length=20)
    first_name = serializers.CharField(max_length=100)
    last_name = serializers.CharField(max_length=100)
    delivery_address = serializers.CharField()
    comment = serializers.CharField(required=False, allow_blank=True)

