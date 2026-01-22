from django.urls import path
from .views import ReviewAPIView, ContactAPIView

urlpatterns = [
    path('api/review/', ReviewAPIView.as_view(), name='review'),
    path('api/contact/', ContactAPIView.as_view(), name='contact'),


]