

# profile done

# from rest_framework.viewsets import ModelViewSet
# from .models import Profile
# from .serializers import ProfileSerializer

# class ProfileViewSet(ModelViewSet):
#     queryset = Profile.objects.all()
#     serializer_class = ProfileSerializer





# time slot done

from rest_framework.viewsets import ModelViewSet
from .models import Profile, TimeSlot
from .serializers import ProfileSerializer, TimeSlotSerializer

class ProfileViewSet(ModelViewSet):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer

class TimeSlotViewSet(ModelViewSet):
    queryset = TimeSlot.objects.all()
    serializer_class = TimeSlotSerializer

    
