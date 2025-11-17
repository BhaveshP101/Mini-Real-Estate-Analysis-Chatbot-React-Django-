from django.urls import path
from . import views

urlpatterns = [
    path("analyze/", views.analyze_query),
    path("upload/", views.upload_file),
]
