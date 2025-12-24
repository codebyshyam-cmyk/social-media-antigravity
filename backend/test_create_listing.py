import requests
import os

# Configuration
BASE_URL = 'http://127.0.0.1:8000/api/'
USERNAME = 'testuser'
PASSWORD = 'password123'

def test_create_listing():
    # 1. Login to get token
    print("Logging in...")
    login_resp = requests.post(BASE_URL + 'token/', data={'username': USERNAME, 'password': PASSWORD})
    if login_resp.status_code != 200:
        print(f"Login failed: {login_resp.text}")
        return
    
    token = login_resp.json()['access']
    headers = {'Authorization': f'Bearer {token}'}
    print("Login successful.")

    # 2. Get Categories
    print("Fetching categories...")
    cat_resp = requests.get(BASE_URL + 'categories/', headers=headers)
    if cat_resp.status_code != 200:
        print(f"Failed to fetch categories: {cat_resp.text}")
        return
    
    categories = cat_resp.json()
    if not categories:
        print("No categories found.")
        return
    
    category_id = categories[0]['id']
    print(f"Using Category ID: {category_id}")

    # 3. Create Listing
    print("Creating listing...")
    
    # Create a valid dummy image file using Pillow
    from PIL import Image
    img = Image.new('RGB', (100, 100), color = 'red')
    img.save('test_image.jpg')

    data = {
        'title': 'Test Product via Script',
        'description': 'This is a test description.',
        'price': '99.99',
        'condition': 'new',
        'product_type': 'sell',
        'category_id': category_id,
        'commission_percentage': '30',
    }
    
    files = {
        'uploaded_images': ('test_image.jpg', open('test_image.jpg', 'rb'), 'image/jpeg')
    }

    resp = requests.post(BASE_URL + 'products/', headers=headers, data=data, files=files)
    
    print(f"Status Code: {resp.status_code}")
    print(f"Response: {resp.text}")

    # Cleanup
    try:
        os.remove('test_image.jpg')
    except:
        pass

if __name__ == '__main__':
    test_create_listing()
