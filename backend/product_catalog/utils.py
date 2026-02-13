from .models import Cart

def get_or_create_cart(request):
    session = request.session

    if not session.session_key:
        session.create()

    cart, created = Cart.objects.get_or_create(
        session_key=session.session_key
    )

    return cart
