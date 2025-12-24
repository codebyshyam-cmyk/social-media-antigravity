import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'campus_connect.settings_new')
django.setup()

from users.models import College

colleges = [
    {"name": "Harvard University", "domain": "harvard.edu", "location": "Cambridge, MA"},
    {"name": "Stanford University", "domain": "stanford.edu", "location": "Stanford, CA"},
    {"name": "MIT", "domain": "mit.edu", "location": "Cambridge, MA"},
    {"name": "University of California, Berkeley", "domain": "berkeley.edu", "location": "Berkeley, CA"},
    {"name": "Example State University", "domain": "example.edu", "location": "Springfield, USA"},
]

for col in colleges:
    obj, created = College.objects.get_or_create(
        domain=col['domain'],
        defaults={'name': col['name'], 'location': col['location']}
    )
    if created:
        print(f"Created: {obj.name}")
    else:
        print(f"Already exists: {obj.name}")

print("Done populating colleges.")
