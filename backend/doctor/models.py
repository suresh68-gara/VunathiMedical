# profile done


# from django.db import models

# class Profile(models.Model):
#     full_name = models.CharField(max_length=50)
#     email = models.EmailField()
#     phone = models.CharField(max_length=15)
#     specialization= models.TextField()
#     license_number=models.TextField()
#     experience=models.PositiveIntegerField()
#     hospital=models.CharField(max_length=40)
#     address=models.CharField(max_length=50)
#     city=models.CharField(max_length=20)
#     state=models.CharField(max_length=20)
#     pincode=models.CharField(max_length=10)

#     def __str__(self):
#         return f"{self.full_name} - {self.email}"




# time slot done


from django.db import models

class Profile(models.Model):
    full_name = models.CharField(max_length=50)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    specialization= models.TextField()
    license_number=models.TextField()
    experience=models.PositiveIntegerField()
    hospital=models.CharField(max_length=40)
    address=models.CharField(max_length=50)
    city=models.CharField(max_length=20)
    state=models.CharField(max_length=20)
    pincode=models.CharField(max_length=10)

    def __str__(self):
        return f"{self.full_name} - {self.email}"

class TimeSlot(models.Model):
    date = models.DateField()
    start_time = models.TimeField()
    duration = models.PositiveIntegerField()

    def __str__(self):
        return f"{self.date} - {self.duration}"