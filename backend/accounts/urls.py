



# Signup

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RegistrationsViewSet,RegistrationsLoginView

router = DefaultRouter()
router.register(r'registrations',RegistrationsViewSet)
urlpatterns =[
    path('api/', include(router.urls)),
    path('api/login/', RegistrationsLoginView.as_view(), name='registrations-login'),
]
