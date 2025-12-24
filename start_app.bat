@echo off
echo Starting Django Backend...
start cmd /k "cd backend && python manage.py runserver"

echo Starting React Frontend...
start cmd /k "cd frontend && npm run dev"

echo App started! Access Frontend at http://localhost:5173 and Backend at http://127.0.0.1:8000
