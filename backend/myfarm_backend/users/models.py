from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    CATEGORY_CHOICES = [
        ("Farmer", "Farmer"),
        ("Supplier", "Supplier"),
        ("Researcher", "Researcher"),
    ]

    mobile_number = models.CharField(max_length=15, blank=True, null=True)
    address = models.TextField(blank=True, null=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default="Farmer")
    profile_photo = models.ImageField(upload_to="profile_photos/", blank=True, null=True)

    def __str__(self):
        return self.username
