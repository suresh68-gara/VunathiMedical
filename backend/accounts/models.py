

# Signup

from django.db import models


class Registrations(models.Model):
    GENDER_CHOICES = [
        ('male','Male'),
        ('female','Female'),
        ('other','Other'),
        ('prefer-not-to-say','Prefer not to say')
    ]
    SPECIALIZATION_CHOICES = [
        ('general','General Physician'),
        ('cardio','Cardiologist'),
        ('neuro','Neurologist'),
        ('ortho','Orthopedic'),
        ('pediatric','Pediatrician'),
        ('gynec','Gynecologist'),
        ('dental','Dentist'),
        ('dermat','Dermatologist')
    ]
    USER_TYPE_CHOICES = [
    ('user','User'),
    ('doctor','Doctor'),
    ('vendor','Vendor'),
    ('delivery','Delivery Partner')
    ]
    full_name = models.CharField(max_length=50)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    password = models.CharField(max_length=128)
    date_of_birth = models.DateField(blank=True, null=True)
    gender = models.CharField(max_length=30, choices=GENDER_CHOICES, blank=True, null=True)
    emergency_contact = models.CharField(max_length=15, blank=True, null=True)
    delivery_address = models.CharField(max_length=50, blank=True, null=True)
    gst_number = models.CharField(max_length=30, blank=True, null=True)
    business_license_number = models.CharField(max_length=15, blank=True, null=True)
    business_number = models.CharField(max_length=15, blank=True, null=True)
    business_address = models.CharField(max_length=50, blank=True, null=True)
    medical_license_number = models.CharField(max_length=25, blank=True, null=True)
    specialization = models.CharField(max_length=30, choices=SPECIALIZATION_CHOICES, blank=True, null=True)
    years_of_experience = models.PositiveIntegerField(blank=True, null=True)
    consultation_fee = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    hospital_address = models.CharField(max_length=50, blank=True, null=True)
    user_type = models.CharField(max_length=20, choices=USER_TYPE_CHOICES)

    def __str__(self):
        return f"{self.full_name} - {self.email}"
