

# signup done

# from rest_framework.viewsets import ModelViewSet
# from .models import Profile
# from .serializers import ProfileSerializer
# from .serializers import LoginSerializer

# class ProfileViewSet(ModelViewSet):
#     queryset = Profile.objects.all()
#     serializer_class = ProfileSerializer





# login done

from rest_framework.viewsets import ModelViewSet
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import Profile
from .serializers import ProfileSerializer


class ProfileViewSet(ModelViewSet):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer


class DeliveryLoginView(APIView):
    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")

        if not email or not password:
            return Response(
                {"message": "Email and password are required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            user = Profile.objects.get(email=email)
        except Profile.DoesNotExist:
            return Response(
                {"message": "Invalid email"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        # plain password check (because model uses CharField)
        if user.password != password:
            return Response(
                {"message": "Invalid password"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        return Response(
            {
                "message": "Login successful",
                "user": {
                    "id": user.id,
                    "full_name": user.full_name,
                    "email": user.email,
                    "phone": user.phone
                }
            },
            status=status.HTTP_200_OK
        )
