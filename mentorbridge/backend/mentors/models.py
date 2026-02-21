from django.db import models

class Mentor(models.Model):
    name = models.CharField(max_length=255)
    profession = models.CharField(max_length=255)
    experience = models.CharField(max_length=100)
    skills = models.TextField(help_text="Comma-separated skills")
    bio = models.TextField(blank=True)
    profile_image = models.URLField(default="https://via.placeholder.com/150")
    rating = models.FloatField(default=0.0)
    video_preview = models.URLField(blank=True, null=True)

    def __str__(self):
        return self.name
