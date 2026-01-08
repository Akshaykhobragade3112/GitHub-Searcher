# GitHub Searcher – Full Stack Application

A full-stack GitHub search application that allows users to search **GitHub Users and Repositories** with efficient **Redis caching**, built using **Django REST Framework** and **React**.

This project was developed as a technical assignment to demonstrate clean architecture, API design, frontend state handling, caching strategies, and deployment readiness.

---

## Demo
- <img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/59aae6cc-c941-4e9b-abcf-463c18d0ac34" />


- <img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/c749eec7-5496-4359-bb16-13d7e6a15f1b" />


---

##  Features

### Frontend
- Search GitHub **Users** and **Repositories**
- Debounced search (API calls only after 3+ characters)
- Auto refresh when switching entity type
- Clean and modern UI (no UI frameworks used)
- Fully responsive:
  - Desktop → 3 column grid
  - Mobile (≤768px) → 2 column grid
- User-friendly states:
  - Initial
  - Loading
  - Empty
  - Error

### Backend
- REST API built with Django REST Framework
- Redis caching (2 hours TTL)
- Prevents duplicate GitHub API calls
- Clean separation of concerns (views, services, serializers)
- Unit tests for caching logic
- Clear cache endpoint

---


---

##  Tech Stack

### Backend
- Python
- Django
- Django REST Framework
- Redis
- django-redis
- Gunicorn

### Frontend
- React (Functional Components + Hooks)
- Axios
- lodash.debounce
- Vanilla CSS (No Bootstrap / Tailwind)

### Deployment
- Render (Backend, Frontend, Redis)

---

##  Project Structure
```
github_searcher/
├── backend/
│ ├── github_searcher/
│ │ ├── settings.py
│ │ ├── urls.py
│ │ └── wsgi.py
│ ├── api/
│ │ ├── views.py
│ │ ├── services.py
│ │ ├── serializers.py
│ │ └── tests.py
│ └── requirements.txt
│
├── frontend/
│ ├── public/
│ ├── src/
│ │ ├── api/
│ │ ├── components/
│ │ ├── styles/
│ │ ├── App.js
│ │ └── index.js
│ └── package.json
│
└── README.md
```


---

##  Backend API Endpoints

### `POST /api/search`
Search GitHub users or repositories.

**Request Body**
```json
{
  "type": "users",
  "text": "octocat"
}
```

**Response**
```
{
  "cached": true,
  "data": {
    "items": []
  }
}
```
- Cached for 2 hours  
- Same request does not hit GitHub again

  ### `POST /api/clear-cache`

Clears all Redis cache.

**Response**
```
{
  "message": "Cache cleared"
}
```

## Local Setup Instructions
**Prerequisites**

- Python 3.10+

- Node.js 18+

- Redis

**Backend Setup**
```
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt


redis-server

python manage.py migrate
python manage.py runserver
```


Backend runs at:
```
http://127.0.0.1:8000
```

**Frontend Setup**
```
cd frontend
npm install
npm start
```

Frontend runs at:
```
http://localhost:3000
```

## Testing

Backend unit tests (Redis cache logic):
```
cd backend
python manage.py test
```
