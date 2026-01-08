from django.urls import path
from .views import SearchAPIView, ClearCacheAPIView

urlpatterns = [
    path('search', SearchAPIView.as_view()),
    path('clear-cache', ClearCacheAPIView.as_view()),
]
