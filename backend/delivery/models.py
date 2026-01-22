# signup done

from django.db import models

def aadhar_front_upload(instance, filename):
    return f"aadharFront/delivery_{instance.email}/{filename}"
def aadhar_back_upload(instance, filename):
    return f"aadharBack/delivery_{instance.email}/{filename}"
def pan_card_upload(instance, filename):
    return f"panCard/delivery_{instance.email}/{filename}"
def driving_license_front_upload(instance, filename):
    return f"drivingLicenseFront/delivery_{instance.email}/{filename}"
def driving_license_back_upload(instance, filename):
    return f"drivingLicenseBack/delivery_{instance.email}/{filename}"
def vehicle_RC_upload(instance, filename):
    return f"vehicleRC/delivery_{instance.email}/{filename}"
def live_photo_upload(instance, filename):
    return f"livePhoto/delivery_{instance.email}/{filename}"

class Profile(models.Model):
    full_name = models.CharField(max_length=30)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    password = models.CharField(max_length=128)
    aadhar_number = models.CharField(max_length=12)
    pan_number = models.CharField(max_length=10)
    driving_license_number = models.CharField(max_length=30)
    vehicle_number = models.CharField(max_length=20)
    aadhar_front = models.ImageField(upload_to=aadhar_front_upload, null=True,blank=True)
    aadhar_back = models.ImageField(upload_to=aadhar_back_upload, null=True,blank=True)
    pan_card = models.ImageField(upload_to=pan_card_upload, null=True,blank=True)
    driving_license_front = models.ImageField(upload_to=driving_license_front_upload, null=True,blank=True)
    driving_license_back = models.ImageField(upload_to=driving_license_back_upload, null=True,blank=True)
    vehicle_RC = models.ImageField(upload_to=vehicle_RC_upload, null=True,blank=True)
    live_photo = models.ImageField(upload_to=live_photo_upload, null=True,blank=True)

    def __str__(self):
        return f"{self.full_name} - {self.email}"





