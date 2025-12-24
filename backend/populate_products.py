import os
import django
import random
from decimal import Decimal

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'campus_connect.settings_new')
django.setup()

from users.models import User, College
from products.models import Product, Category, ProductImage
from django.core.files.base import ContentFile
from io import BytesIO
from PIL import Image, ImageDraw, ImageFont

def generate_image(title, color):
    # Create a solid color image
    img = Image.new('RGB', (600, 400), color=color)
    d = ImageDraw.Draw(img)
    
    # Add text (title)
    # Try to load a font, fallback to default
    try:
        font = ImageFont.truetype("arial.ttf", 40)
    except IOError:
        font = ImageFont.load_default()
        
    # Calculate text position (center)
    # Simple centering for default font or arial
    d.text((50, 180), title[:30], fill=(255, 255, 255), font=font)
    
    # Save to BytesIO
    buffer = BytesIO()
    img.save(buffer, format='JPEG')
    return ContentFile(buffer.getvalue(), name=f"{title.replace(' ', '_')}.jpg")

def populate():
    # 1. Get all Colleges
    colleges = College.objects.all()
    if not colleges.exists():
        print("No colleges found. Run populate_colleges.py first.")
        return

    # 2. Create Categories
    categories = [
        "Textbooks", "Electronics", "Furniture", "Clothing", "Stationery", "Sports"
    ]
    for cat_name in categories:
        Category.objects.get_or_create(name=cat_name, defaults={"slug": cat_name.lower()})

    # 3. Create Products for EACH college
    products_data = [
        {"title": "Calculus: Early Transcendentals", "cat": "Textbooks", "price": 45.00, "type": "sell", "cond": "used", "desc": "Used for one semester, good condition.", "color": "#4F46E5"}, # Indigo
        {"title": "Graphing Calculator TI-84", "cat": "Electronics", "price": 80.00, "type": "sell", "cond": "used", "desc": "Works perfectly, includes cover.", "color": "#10B981"}, # Emerald
        {"title": "Dorm Mini Fridge", "cat": "Furniture", "price": 50.00, "type": "sell", "cond": "used", "desc": "Clean, keeps things cold.", "color": "#F59E0B"}, # Amber
        {"title": "Physics Lab Coat", "cat": "Clothing", "price": 15.00, "type": "sell", "cond": "new", "desc": "Never worn, size M.", "color": "#EF4444"}, # Red
        {"title": "DSLR Camera Canon EOS", "cat": "Electronics", "price": 25.00, "type": "rent", "cond": "used", "desc": "Rent for your photography class projects. Price per day.", "max_days": 7, "color": "#3B82F6"}, # Blue
        {"title": "Introduction to Algorithms", "cat": "Textbooks", "price": 60.00, "type": "sell", "cond": "new", "desc": "Brand new, hard cover.", "color": "#8B5CF6"}, # Violet
        {"title": "Gaming Monitor 24inch", "cat": "Electronics", "price": 120.00, "type": "sell", "cond": "used", "desc": "144Hz refresh rate, no dead pixels.", "color": "#EC4899"}, # Pink
        {"title": "Study Desk Lamp", "cat": "Furniture", "price": 10.00, "type": "sell", "cond": "used", "desc": "LED lamp with adjustable brightness.", "color": "#14B8A6"}, # Teal
        {"title": "Tennis Racket", "cat": "Sports", "price": 5.00, "type": "rent", "cond": "used", "desc": "Wilson racket, good grip. Price per day.", "max_days": 3, "color": "#84CC16"}, # Lime
        {"title": "Scientific Notebooks (Pack of 3)", "cat": "Stationery", "price": 8.00, "type": "sell", "cond": "new", "desc": "Grid paper, spiral bound.", "color": "#6366F1"}, # Indigo
    ]

    for college in colleges:
        print(f"\nPopulating for: {college.name}")
        # Create a dummy seller for this college
        seller_username = f"seller_{college.domain.split('.')[0]}"
        seller, _ = User.objects.get_or_create(username=seller_username, email=f"seller@{college.domain}")
        seller.set_password("password123")
        seller.college = college
        seller.save()

        for p in products_data:
            category = Category.objects.get(name=p["cat"])
            # Add some randomness to price/title to make it look real
            price = Decimal(str(p["price"])) + Decimal(random.randint(-5, 5))
            
            prod, created = Product.objects.get_or_create(
                title=p["title"],
                seller=seller,
                defaults={
                    "category": category,
                    "description": p["desc"],
                    "price": price,
                    "condition": p["cond"],
                    "product_type": p["type"],
                    "max_rent_days": p.get("max_days"),
                    "commission_percentage": Decimal("30.00"),
                    "is_available": True
                }
            )
            
            if created:
                print(f"  - Created: {prod.title}")
                # Create Image
                img_file = generate_image(p["title"], p["color"])
                ProductImage.objects.create(product=prod, image=img_file)
                print(f"    - Added Image")
            else:
                print(f"  - Exists: {prod.title}")
                # Check if image exists, if not add one
                if not prod.images.exists():
                    img_file = generate_image(p["title"], p["color"])
                    ProductImage.objects.create(product=prod, image=img_file)
                    print(f"    - Added Missing Image")

if __name__ == '__main__':
    populate()
