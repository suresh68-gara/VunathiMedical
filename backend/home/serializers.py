
# review done

# from rest_framework import serializers
# from .models import Review

# class ReviewSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Review
#         fields = ['id','name','email','rating','comment']








# contact done

from rest_framework import serializers
from .models import Review, Contact

class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ['id','name','email','rating','comment']


class ContactSerializers(serializers.ModelSerializer):
    class Meta:
        model = Contact
        fields = ['id','name','email','phone','service','message']

