from django.urls import path
from .views import save_username

urlpatterns = [
    path('save/', save_username),
]
