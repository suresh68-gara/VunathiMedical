from django.db import models
PRIORITY_CHOICES = [
    ('low','Low',),
    ('medium','Medium',),
    ('high','High',)
]

class Appointment(models.Model):
    doctor = models.CharField(max_length=50)
    date = models.DateField()
    time = models.TimeField()
    priority = models.CharField(max_length=10, choices=PRIORITY_CHOICES)
    fee = models.DecimalField(max_digits=8, decimal_places=2)
    type = models.CharField(max_length=30)

    def __str__(self):
      return f"{self.doctor} - {self.date} {self.time}"
