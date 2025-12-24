from django.db import models
from django.conf import settings
from products.models import Product

class Review(models.Model):
    reviewer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='reviews_given')
    reviewee = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='reviews_received') # Seller/Lender
    product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True, blank=True)
    
    rating = models.DecimalField(max_digits=3, decimal_places=1, help_text="1.0 to 5.0")
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.rating} by {self.reviewer} for {self.reviewee}"
