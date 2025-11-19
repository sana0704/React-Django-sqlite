from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import User

@api_view(['POST'])
def save_username(request):
    username = request.data.get('username')
    if username:
        User.objects.create(username=username)
        return Response({"message": "Username saved!"})
    return Response({"error": "Username required"}, status=400)
