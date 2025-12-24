from rest_framework import serializers
from .models import Transaction
from products.serializers import ProductSerializer
from users.serializers import UserSerializer

class TransactionSerializer(serializers.ModelSerializer):
    product_details = ProductSerializer(source='product', read_only=True)
    buyer_details = UserSerializer(source='buyer', read_only=True)
    
    class Meta:
        model = Transaction
        fields = '__all__'
        read_only_fields = ('buyer', 'created_at', 'updated_at')
