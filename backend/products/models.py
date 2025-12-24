from django.db import models
from django.conf import settings

class Category(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)

    def __str__(self):
        return self.name
    
    class Meta:
        verbose_name_plural = "Categories"

class Product(models.Model):
    CONDITION_CHOICES = (
        ('new', 'New'),
        ('used', 'Used'),
    )
    TYPE_CHOICES = (
        ('sell', 'Sell'),
        ('rent', 'Rent'),
    )
    
    seller = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='products')
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True)
    title = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    condition = models.CharField(max_length=10, choices=CONDITION_CHOICES, default='used')
    product_type = models.CharField(max_length=10, choices=TYPE_CHOICES, default='sell')
    
    # Rent specific fields
    max_rent_days = models.PositiveIntegerField(null=True, blank=True, help_text="Max days willing to rent")
    
    # Availability and Status
    is_available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # Commission and Priority
    commission_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=30.00, help_text="Commission percentage willing to give")
    priority_score = models.IntegerField(default=0, help_text="Calculated based on commission")

    def save(self, *args, **kwargs):
        # Simple logic: higher commission = higher priority
        self.priority_score = int(self.commission_percentage)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title

class ProductImage(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='product_images/')
    
    def __str__(self):
        return f"Image for {self.product.title}"
