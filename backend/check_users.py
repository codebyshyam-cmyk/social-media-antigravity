import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'campus_connect.settings_new')
django.setup()

from users.models import User

def check_users():
    print("--- User Colleges ---")
    for u in User.objects.all():
        college_name = u.college.name if u.college else "No College"
        print(f"User: {u.username} | College: {college_name}")

if __name__ == '__main__':
    check_users()
