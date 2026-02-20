from django.db import models

class Mentor(models.Model):
    name = models.CharField(max_length=255)
    profession = models.CharField(max_length=255)
    experience = models.CharField(max_length=100)
    skills = models.TextField(help_text="Comma-separated skills")
    bio = models.TextField(blank=True)

    def __str__(self):
        return self.name
