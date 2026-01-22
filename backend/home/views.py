
# review done

# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework import status
# from .models import Review
# from .serializers import ReviewSerializer

# class ReviewAPIView(APIView):
#     def get(self, request):
#         result = Review.objects.all()
#         serializer = ReviewSerializer(result, many=True)
#         return Response(serializer.data)
    
#     def post(self, request):
#         serializer = ReviewSerializer(data=request.data)
#         if serializer.is_valid():
#            serializer.save()
#            return Response(serializer.data, status=status.HTTP_201_CREATED)
#         return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
 







# contact done


from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Review, Contact
from .serializers import ReviewSerializer, ContactSerializers

class ReviewAPIView(APIView):
    def get(self, request):
        result = Review.objects.all()
        serializer = ReviewSerializer(result, many=True)
        return Response(serializer.data)
    
    def post(self, request):
        serializer = ReviewSerializer(data=request.data)
        if serializer.is_valid():
           serializer.save()
           return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ContactAPIView(APIView):
    def get(self, request):
        result = Contact.objects.all()
        serializer = ContactSerializers(result, many=True)
        return Response(serializer.data)
    
    def post(self, request):
        serializer = ContactSerializers(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
 