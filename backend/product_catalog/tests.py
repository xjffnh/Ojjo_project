from decimal import Decimal

from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase
from rest_framework_simplejwt.tokens import AccessToken

from .models import Order, OrderItem, Product


class OrderAccessTests(APITestCase):
    def setUp(self):
        self.product = Product.objects.create(name="Test Product", price=Decimal("1000"), stock=10)

    def _checkout_payload(self):
        return {
            "email": "buyer@example.com",
            "phone": "77000000000",
            "first_name": "Buyer",
            "last_name": "User",
            "delivery_address": "Main street 1",
            "comment": "",
        }

    def _add_product_to_cart(self, client):
        response = client.post("/api/products/cart/add/", {"product_id": self.product.id, "quantity": 1}, format="json")
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_checkout_binds_order_to_authenticated_user(self):
        user_model = get_user_model()
        user = user_model.objects.create_user(
            email="user1@example.com",
            phone="70000000001",
            password="pass12345",
            first_name="User",
            last_name="One",
        )
        token = str(AccessToken.for_user(user))

        self._add_product_to_cart(self.client)

        response = self.client.post(
            "/api/products/cart/checkout/",
            self._checkout_payload(),
            format="json",
            HTTP_AUTHORIZATION=f"Bearer {token}",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        order = Order.objects.get(id=response.data["id"])
        self.assertEqual(order.user_id, user.id)

    def test_authenticated_user_cannot_open_guest_order_by_shared_session(self):
        self._add_product_to_cart(self.client)
        checkout_response = self.client.post("/api/products/cart/checkout/", self._checkout_payload(), format="json")
        self.assertEqual(checkout_response.status_code, status.HTTP_201_CREATED)
        order_id = checkout_response.data["id"]

        user_model = get_user_model()
        another_user = user_model.objects.create_user(
            email="user2@example.com",
            phone="70000000002",
            password="pass12345",
            first_name="User",
            last_name="Two",
        )
        another_token = str(AccessToken.for_user(another_user))

        get_response = self.client.get(
            f"/api/products/orders/{order_id}/",
            HTTP_AUTHORIZATION=f"Bearer {another_token}",
        )

        self.assertEqual(get_response.status_code, status.HTTP_403_FORBIDDEN)

    def test_my_orders_returns_only_user_orders(self):
        user_model = get_user_model()
        owner = user_model.objects.create_user(
            email="owner@example.com",
            phone="70000000003",
            password="pass12345",
            first_name="Owner",
            last_name="User",
        )
        other = user_model.objects.create_user(
            email="other@example.com",
            phone="70000000004",
            password="pass12345",
            first_name="Other",
            last_name="User",
        )

        owner_order = Order.objects.create(
            user=owner,
            session_key="owner-session",
            email="owner@example.com",
            phone="70000000003",
            first_name="Owner",
            last_name="User",
            delivery_address="Owner address",
            subtotal=Decimal("1000"),
            total=Decimal("1000"),
        )
        OrderItem.objects.create(
            order=owner_order,
            product=self.product,
            product_name=self.product.name,
            price=Decimal("1000"),
            quantity=1,
        )

        other_order = Order.objects.create(
            user=other,
            session_key="other-session",
            email="other@example.com",
            phone="70000000004",
            first_name="Other",
            last_name="User",
            delivery_address="Other address",
            subtotal=Decimal("1000"),
            total=Decimal("1000"),
        )
        OrderItem.objects.create(
            order=other_order,
            product=self.product,
            product_name=self.product.name,
            price=Decimal("1000"),
            quantity=1,
        )

        token = str(AccessToken.for_user(owner))
        response = self.client.get("/api/products/orders/my/", HTTP_AUTHORIZATION=f"Bearer {token}")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["id"], owner_order.id)
