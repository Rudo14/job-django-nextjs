from django.conf import settings
from django.db import models


class Tag(models.Model):
    """Tag label; reused across posts."""

    name = models.CharField(max_length=100, unique=True)
    
    def __str__(self):
        return self.name


class Application(models.Model):
    """User applied to a job post (one per user per post)."""

    applicant = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="job_applications",
    )
    post = models.ForeignKey(
        "Post",
        on_delete=models.CASCADE,
        related_name="applications",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["applicant", "post"],
                name="unique_applicant_per_post",
            )
        ]

    def __str__(self):
        return f"{self.applicant.email} → Post {self.post_id}"


class Post(models.Model):
    """Job post created by an employer."""

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="posts",
    )
    company_name = models.CharField(max_length=200, blank=True)
    company_email = models.EmailField(max_length=254, blank=True)
    description = models.TextField(blank=True)
    tags = models.ManyToManyField(Tag, related_name="posts", blank=True)
    location = models.CharField(max_length=100, blank=True)
    work_type = models.CharField(max_length=50, blank=True)
    language = models.CharField(max_length=100, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Post {self.id}"
