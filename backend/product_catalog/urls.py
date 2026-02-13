from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    BrandViewSet,
    CategoryViewSet,
    CollectionViewSet,
    EventViewSet,
    ProductViewSet,
    SeasonViewSet,
    SexViewSet,
    add_to_cart,
    change_quantity,
    checkout_cart,
    get_cart,
    get_my_orders,
    get_order,
    remove_from_cart,
)

router = DefaultRouter()
router.register(r"categories", CategoryViewSet)
router.register(r"brands", BrandViewSet)
router.register(r"collections", CollectionViewSet)
router.register(r"sex", SexViewSet)
router.register(r"seasons", SeasonViewSet)
router.register(r"events", EventViewSet)
router.register(r"products", ProductViewSet, basename="products")

urlpatterns = [
    path("", include(router.urls)),
    path("cart/", get_cart),
    path("cart/add/", add_to_cart),
    path("cart/change/", change_quantity),
    path("cart/remove/", remove_from_cart),
    path("cart/checkout/", checkout_cart),
    path("orders/my/", get_my_orders),
    path("orders/<int:order_id>/", get_order),
]
