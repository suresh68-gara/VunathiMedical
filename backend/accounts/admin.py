


from django.contrib import admin
from .models import Registrations


@admin.register(Registrations)
class RegistrationsAdmin(admin.ModelAdmin):
    list_display = ('id','full_name','email','phone','password','date_of_birth','gender','emergency_contact','delivery_address','gst_number','business_license_number','business_number','business_address','medical_license_number','specialization','years_of_experience','consultation_fee','hospital_address','user_type')
    ordering = ('id',)

