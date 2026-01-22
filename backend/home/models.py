

# review done

# from django.db import models

# class Review(models.Model):
#     name= models.CharField(max_length=50)
#     email = models.EmailField()
#     rating = models.PositiveIntegerField() 
#     comment = models.TextField(max_length=500)  

#     def __str__(self):
#         return f"{self.name} - {self.email}"








# contact done

from django.db import models

class Review(models.Model):
    name= models.CharField(max_length=50)
    email = models.EmailField()
    rating = models.PositiveIntegerField() 
    comment = models.TextField(max_length=500)  

    def __str__(self):
        return f"{self.name} - {self.email}"
    
class Contact(models.Model):
    SERVICE_CHOICES = [
        ('medicine-delivery', 'Medicine Delivery'),
        ('doctor-consultation', 'Doctor Consultation'),
        ('baby-care', 'Baby Care Delivery'),
        ('pregnancy-care', 'Pregnancy Care'),
        ('general-physician', 'General Physician'),
        ('other', 'Other'),
    ]

    name = models.CharField(max_length=20)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    service = models.CharField(max_length=50, choices=SERVICE_CHOICES)
    message = models.TextField()
