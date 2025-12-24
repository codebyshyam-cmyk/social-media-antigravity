from django.db import models
from django.conf import settings
from products.models import Product

class Transaction(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('paid', 'Paid'),
        ('rented', 'Rented'), # Active rental
        ('completed', 'Completed'), # Returned or Sold
        ('cancelled', 'Cancelled'),
    )
    
    PAYMENT_METHODS = (
        ('cash', 'Cash'),
        ('upi', 'UPI'),
        ('card', 'Card'),
    )

    buyer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='purchases')
    product = models.ForeignKey(Product, on_delete=models.PROTECT, related_name='transactions')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    payment_method = models.CharField(max_length=10, choices=PAYMENT_METHODS, default='cash')
    
    # Rental specific
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.buyer} - {self.product} ({self.status})"
    
    @property
    def days_left(self):
        if self.status == 'rented' and self.end_date:
            from django.utils import timezone
            import datetime
            today = timezone.now().date()
            delta = self.end_date - today
            return delta.days
        return None
