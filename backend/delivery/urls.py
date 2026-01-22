


# signup

# from django.urls import path, include
# from rest_framework.routers import DefaultRouter
# from .views import ProfileViewSet, delivery_login  

# router = DefaultRouter()
# router.register(r'profile', ProfileViewSet) 

# urlpatterns = [
#     path('api/', include(router.urls)),
# ]






# login 

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProfileViewSet, DeliveryLoginView

router = DefaultRouter()
router.register(r'profile', ProfileViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
    path('api/login/', DeliveryLoginView.as_view(), name='delivery-login'),
]
