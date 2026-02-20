from django.db import models
from django.conf import settings

class Career(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    required_skills = models.TextField(help_text="Comma-separated list of skills")
    recommended_learning_roadmap = models.TextField()
    estimated_salary_range = models.CharField(max_length=100)

    def __str__(self):
        return self.title

class CareerRecommendation(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    recommended_careers = models.ManyToManyField(Career)
    created_at = models.DateTimeField(auto_now_add=True)
    input_skills = models.TextField()
    input_interests = models.TextField()

    def __str__(self):
        return f"Recommendation for {self.user} at {self.created_at}"
