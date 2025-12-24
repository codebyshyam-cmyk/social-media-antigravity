import os
import django
import json
from django.core.serializers.json import DjangoJSONEncoder

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'campus_connect.settings_new')
django.setup()

from products.models import Product
from products.serializers import ProductSerializer
from users.models import User

def debug():
    print("--- Users ---")
    for u in User.objects.all():
        print(f"User: {u.username} (ID: {u.id}), College: {u.college}")

    print("\n--- Products ---")
    products = Product.objects.all()
    for p in products:
        print(f"Product: {p.title} (ID: {p.id}), Seller: {p.seller.username} (ID: {p.seller.id}), College: {p.seller.college}")

    print("\n--- Serializer Output (First Product) ---")
    if products.exists():
        serializer = ProductSerializer(products.first())
        print(json.dumps(serializer.data, cls=DjangoJSONEncoder, indent=2))

if __name__ == '__main__':
    debug()
