from django.contrib.auth.models import AbstractUser
from django.db import models


class UserType(models.TextChoices):
    EMPLOYER = "employer", "Employer"
    INDIVIDUAL = "individual", "Individual"


class User(AbstractUser):
    email = models.EmailField(unique=True)
    first_name = models.CharField(max_length=150)
    last_name = models.CharField(max_length=150, blank=True)
    user_type = models.CharField(
        max_length=20,
        choices=UserType.choices,
        default=UserType.INDIVIDUAL,
    )

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username", "first_name", "user_type"]

    def __str__(self):
        return self.email
