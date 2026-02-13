
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from product_catalog.views import ProductDetailAPIView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/products/', include('product_catalog.urls')),
    path('api/product/<int:pk>', ProductDetailAPIView.as_view()),
    path('api/users/', include('users.urls'))
    ]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)