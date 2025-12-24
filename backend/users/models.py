from django.db import models
from django.contrib.auth.models import AbstractUser

class College(models.Model):
    name = models.CharField(max_length=255)
    domain = models.CharField(max_length=100, unique=True, help_text="e.g., 'mit.edu' or 'college.com'")
    location = models.CharField(max_length=255, blank=True)

    def __str__(self):
        return self.name

class User(AbstractUser):
    college = models.ForeignKey(College, on_delete=models.SET_NULL, null=True, blank=True, related_name='students')
    phone_number = models.CharField(max_length=15, blank=True)
    profile_picture = models.ImageField(upload_to='profile_pics/', blank=True, null=True)
    
    # Additional fields for tracking reputation/trust could go here
    
    def __str__(self):
        return self.username
