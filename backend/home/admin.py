


# from django.contrib import admin
# from .models import Review

# # Register your models here
# admin.site.register(Review)









from django.contrib import admin
from .models import Review, Contact


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'email', 'rating', 'comment')
    ordering = ('id',)


@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'email', 'phone', 'service', 'message')
    ordering = ('id',)
    