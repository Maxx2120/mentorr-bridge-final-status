from django.urls import path
from .views import CareerListView, RecommendationView

urlpatterns = [
    path('list', CareerListView.as_view(), name='career_list'),
    path('recommend', RecommendationView.as_view(), name='career_recommend'),
]
