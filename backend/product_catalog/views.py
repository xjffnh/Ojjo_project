from django.db import transaction
from rest_framework import status, viewsets
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.generics import RetrieveAPIView
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.viewsets import ModelViewSet
from rest_framework_simplejwt.authentication import JWTAuthentication

from users.permissions import IsModeratorOrAdmin

from .models import (
    Brand,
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
from .serializers import (
    BrandSerializer,
    CartSerializer,
    CategorySerializer,
    CollectionSerializer,
    EventSerializer,
    OrderCreateSerializer,
    OrderSummarySerializer,
    OrderSerializer,
    ProductSerializer,
    SeasonSerializer,
    SexSerializer,
)
from .utils import get_or_create_cart


def get_optional_user_from_jwt(request):
    auth = JWTAuthentication()
    try:
        user_auth_tuple = auth.authenticate(request)
    except Exception:
        return None

    if user_auth_tuple:
        user, _token = user_auth_tuple
        return user

    return None


class SimpleViewSet(ModelViewSet):
    pagination_class = None
    permission_classes = [IsModeratorOrAdmin]


class CategoryViewSet(SimpleViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class BrandViewSet(SimpleViewSet):
    queryset = Brand.objects.all()
    serializer_class = BrandSerializer


class CollectionViewSet(SimpleViewSet):
    queryset = Collection.objects.all()
    serializer_class = CollectionSerializer


class SexViewSet(SimpleViewSet):
    queryset = Sex.objects.all()
    serializer_class = SexSerializer


class SeasonViewSet(SimpleViewSet):
    queryset = Season.objects.all()
    serializer_class = SeasonSerializer


class EventViewSet(SimpleViewSet):
    queryset = Event.objects.all()
    serializer_class = EventSerializer


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsModeratorOrAdmin]
    parser_classes = [MultiPartParser, FormParser]


class ProductDetailAPIView(RetrieveAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsModeratorOrAdmin]


@api_view(["GET"])
@authentication_classes([])
@permission_classes([AllowAny])
def get_cart(request):
    cart = get_or_create_cart(request)
    return Response(CartSerializer(cart).data)


@api_view(["POST"])
@authentication_classes([])
@permission_classes([AllowAny])
def add_to_cart(request):
    cart = get_or_create_cart(request)

    product_id = request.data.get("product_id")
    quantity = request.data.get("quantity", 1)

    try:
        product_id = int(product_id)
        quantity = int(quantity)
    except (TypeError, ValueError):
        return Response({"error": "product_id and quantity must be integers"}, status=status.HTTP_400_BAD_REQUEST)

    if quantity <= 0:
        return Response({"error": "quantity must be greater than 0"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        product = Product.objects.get(id=product_id)
    except Product.DoesNotExist:
        return Response({"error": "Product not found"}, status=status.HTTP_404_NOT_FOUND)

    item, created = CartItem.objects.get_or_create(
        cart=cart,
        product=product,
        defaults={"price_at_time": product.price_with_discount, "quantity": 0},
    )

    new_quantity = item.quantity + quantity
    if new_quantity > product.stock:
        return Response({"error": "Not enough stock"}, status=status.HTTP_400_BAD_REQUEST)

    item.quantity = new_quantity
    if created and item.price_at_time == 0:
        item.price_at_time = product.price_with_discount
    item.save(update_fields=["quantity", "price_at_time"])

    return Response(CartSerializer(cart).data, status=status.HTTP_200_OK)


@api_view(["PATCH"])
@authentication_classes([])
@permission_classes([AllowAny])
def change_quantity(request):
    cart = get_or_create_cart(request)

    item_id = request.data.get("item_id")
    quantity = request.data.get("quantity")

    try:
        item_id = int(item_id)
        quantity = int(quantity)
    except (TypeError, ValueError):
        return Response({"error": "item_id and quantity must be integers"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        item = CartItem.objects.select_related("product").get(id=item_id, cart=cart)
    except CartItem.DoesNotExist:
        return Response({"error": "Item not found"}, status=status.HTTP_404_NOT_FOUND)

    if quantity <= 0:
        return Response(
            {"error": "quantity must be greater than 0"},
            status=status.HTTP_400_BAD_REQUEST,
        )

    if quantity > item.product.stock:
        return Response({"error": "Not enough stock"}, status=status.HTTP_400_BAD_REQUEST)

    item.quantity = quantity
    item.save(update_fields=["quantity"])

    return Response(CartSerializer(cart).data, status=status.HTTP_200_OK)


@api_view(["POST", "DELETE"])
@authentication_classes([])
@permission_classes([AllowAny])
def remove_from_cart(request):
    cart = get_or_create_cart(request)
    item_id = request.data.get("item_id")

    try:
        item_id = int(item_id)
    except (TypeError, ValueError):
        return Response({"error": "item_id must be an integer"}, status=status.HTTP_400_BAD_REQUEST)

    deleted_count, _ = CartItem.objects.filter(id=item_id, cart=cart).delete()
    if not deleted_count:
        return Response({"error": "Item not found"}, status=status.HTTP_404_NOT_FOUND)

    return Response(CartSerializer(cart).data, status=status.HTTP_200_OK)


@api_view(["POST"])
@authentication_classes([])
@permission_classes([AllowAny])
def checkout_cart(request):
    cart = get_or_create_cart(request)
    cart_items = list(cart.items.select_related("product"))

    if not cart_items:
        return Response({"error": "Cart is empty"}, status=status.HTTP_400_BAD_REQUEST)

    input_serializer = OrderCreateSerializer(data=request.data)
    input_serializer.is_valid(raise_exception=True)

    with transaction.atomic():
        product_ids = [item.product_id for item in cart_items]
        products_by_id = {
            p.id: p for p in Product.objects.select_for_update().filter(id__in=product_ids)
        }

        subtotal = 0
        for item in cart_items:
            product = products_by_id[item.product_id]
            if item.quantity > product.stock:
                return Response(
                    {"error": f"Not enough stock for '{product.name}'"},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            subtotal += item.line_total

        user = get_optional_user_from_jwt(request)
        order = Order.objects.create(
            user=user,
            session_key=request.session.session_key or "",
            subtotal=subtotal,
            total=subtotal,
            **input_serializer.validated_data,
        )

        order_items = []
        for item in cart_items:
            product = products_by_id[item.product_id]
            order_items.append(
                OrderItem(
                    order=order,
                    product=product,
                    product_name=product.name,
                    price=item.price_at_time,
                    quantity=item.quantity,
                )
            )
            product.stock -= item.quantity
            product.save(update_fields=["stock"])

        OrderItem.objects.bulk_create(order_items)
        cart.items.all().delete()

    return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


@api_view(["GET"])
@authentication_classes([])
@permission_classes([AllowAny])
def get_order(request, order_id):
    try:
        order = Order.objects.prefetch_related("items").get(id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"}, status=status.HTTP_404_NOT_FOUND)

    user = get_optional_user_from_jwt(request)
    if user and (user.is_staff or order.user_id == user.id):
        return Response(OrderSerializer(order).data)
    if user:
        return Response({"error": "Forbidden"}, status=status.HTTP_403_FORBIDDEN)

    session_key = request.session.session_key
    if session_key and order.session_key == session_key:
        return Response(OrderSerializer(order).data)

    return Response({"error": "Forbidden"}, status=status.HTTP_403_FORBIDDEN)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_my_orders(request):
    orders = (
        Order.objects.filter(user=request.user)
        .prefetch_related("items")
        .order_by("-created_at")
    )
    return Response(OrderSummarySerializer(orders, many=True).data)
