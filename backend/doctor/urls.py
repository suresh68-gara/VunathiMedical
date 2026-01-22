# profile done

# from django.urls import path, include
# from rest_framework.routers import DefaultRouter
# from .views import ProfileViewSet

# router = DefaultRouter()
# router.register(r'profiles', ProfileViewSet) 

# urlpatterns = [
#     path('api/', include(router.urls)),
# ]









# time slot done

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProfileViewSet, TimeSlotViewSet

router = DefaultRouter()
router.register(r'profiles', ProfileViewSet)
router.register(r'timeslots', TimeSlotViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
]