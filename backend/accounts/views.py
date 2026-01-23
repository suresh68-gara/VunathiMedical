


# signup


from rest_framework.viewsets import ModelViewSet
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Registrations
from .serializers import RegistrationsSerializer

class RegistrationsViewSet(ModelViewSet):
    queryset = Registrations.objects.all()
    serializer_class = RegistrationsSerializer


class RegistrationsLoginView(APIView):
    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")

        if not email or not password:
            return Response(
                {"message": "Email and password are required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            user = Registrations.objects.get(email=email)
        except Registrations.DoesNotExist:
            return Response({"error": "Invalid email"}, status=401)
           

        # plain password check (because model uses CharField)
        if user.password != password:
            return Response({"error": "Invalid password"}, status=401)

        return Response(
            {
                "message": "Login successful",
                "user": {
                    "id": user.id,
                    "full_name": user.full_name,
                    "email": user.email,
                    "phone": user.phone,
                    "user_type": user.user_type
                }
            },
            status=status.HTTP_200_OK
        )

