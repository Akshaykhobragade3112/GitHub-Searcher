from django.shortcuts import render

# Create your views here.
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.core.cache import cache

from .serializers import SearchSerializer
from .services import search_github

class SearchAPIView(APIView):
    def post(self, request):
        serializer = SearchSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=400)

        search_type = serializer.validated_data["type"]
        text = serializer.validated_data["text"]

        try:
            data, cached = search_github(search_type, text)
            return Response({
                "cached": cached,
                "data": data
            })
        except Exception as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

class ClearCacheAPIView(APIView):
    def post(self, request):
        cache.clear()
        return Response({"message": "Cache cleared"})
