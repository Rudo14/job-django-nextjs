import math

from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView


from django.db.models import Q

from .models import Application, Post
from .serializers import (
    ApplicationSerializer,
    MyApplicationSerializer,
    PostCreateSerializer,
    PostSerializer,
)


class PostListCreateView(APIView):
    """List my posts (employer) or create a new post."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        posts = Post.objects.filter(created_by=request.user)
        serializer = PostSerializer(posts, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = PostCreateSerializer(
            data=request.data, context={"request": request}
        )
        if serializer.is_valid():
            post = serializer.save()
            return Response(PostSerializer(post).data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class PostDetailView(APIView):
    """Get a single post by id (owner only)."""

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        post = Post.objects.filter(created_by=request.user, pk=pk).first()
        if not post:
            return Response(
                {"detail": "Not found."},
                status=status.HTTP_404_NOT_FOUND,
            )
        serializer = PostSerializer(post)
        return Response(serializer.data)


class PostLatestView(APIView):
    """Get last 3 posts for home page."""

    permission_classes = [AllowAny]

    def get(self, request):
        posts = Post.objects.order_by("-created_at")[:3]
        serializer = PostSerializer(posts, many=True)
        return Response(serializer.data)


class PostAllView(APIView):
    """Get all posts with simple pagination (public, for Jobs page)."""

    permission_classes = [AllowAny]

    def get(self, request):
        try:
            page = int(request.query_params.get("page", 1) or 1)
        except (TypeError, ValueError):
            page = 1

        page = max(page, 1)
        page_size = 3  # always 3 posts per page

        queryset = Post.objects.order_by("-created_at")

        search = (request.query_params.get("search") or "").strip()
        if search:
            search = search.lower()
            queryset = queryset.filter(
                Q(tags__name__icontains=search)
                | Q(company_name__icontains=search)
                | Q(description__icontains=search)
                | Q(location__icontains=search)
                | Q(language__icontains=search)
            ).distinct()
        total = queryset.count()
        total_pages = max(math.ceil(total / page_size), 1) if total else 1

        if page > total_pages:
            page = total_pages

        start = (page - 1) * page_size
        end = start + page_size
        posts = queryset[start:end]

        serializer = PostSerializer(posts, many=True)
        return Response(
            {
                "results": serializer.data,
                "total": total,
                "page": page,
                "page_size": page_size,
                "total_pages": total_pages,
            }
        )


class PostPublicDetailView(APIView):
    """Get a single post by id (any authenticated user, for job view)."""

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        post = Post.objects.filter(pk=pk).first()
        if not post:
            return Response(
                {"detail": "Not found."},
                status=status.HTTP_404_NOT_FOUND,
            )
        serializer = PostSerializer(post)
        return Response(serializer.data)


class ApplyToPostView(APIView):
    """Record that the current user applied to a job (POST). Only individuals can apply; employers cannot."""

    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        if getattr(request.user, "user_type", None) == "employer":
            return Response(
                {"detail": "Employers cannot apply to jobs."},
                status=status.HTTP_403_FORBIDDEN,
            )
        post = Post.objects.filter(pk=pk).first()
        if not post:
            return Response(
                {"detail": "Not found."},
                status=status.HTTP_404_NOT_FOUND,
            )
        if Application.objects.filter(applicant=request.user, post=post).exists():
            return Response(
                {"detail": "You have already applied to this job."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        Application.objects.create(applicant=request.user, post=post)
        return Response({"detail": "Application recorded."}, status=status.HTTP_201_CREATED)


class PostApplicationsListView(APIView):
    """List applications for a post (employer/owner only)."""

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        post = Post.objects.filter(created_by=request.user, pk=pk).first()
        
        if not post:
            return Response(
                {"detail": "Not found."},
                status=status.HTTP_404_NOT_FOUND,
            )
        applications = post.applications.all()
        serializer = ApplicationSerializer(applications, many=True)
        return Response(serializer.data)


class MyAppliedPostIdsView(APIView):
    """List post IDs the current user has applied to (for jobs list badges). Only for individual users."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        if getattr(request.user, "user_type", None) == "employer":
            return Response(
                {"detail": "Only individuals can have applied-to jobs."},
                status=status.HTTP_403_FORBIDDEN,
            )
        post_ids = list(
            Application.objects.filter(applicant=request.user).values_list(
                "post_id", flat=True
            )
        )
        return Response({"post_ids": post_ids})


class MyApplicationsListView(APIView):
    """List jobs the current user has applied to (full post + applied_at). Only for individual users."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        if getattr(request.user, "user_type", None) == "employer":
            return Response(
                {"detail": "Only individuals can view their applications."},
                status=status.HTTP_403_FORBIDDEN,
            )
        applications = (
            Application.objects.filter(applicant=request.user)
            .order_by("-created_at")
            .select_related("post")
            .prefetch_related("post__tags")
        )
        serializer = MyApplicationSerializer(applications, many=True)
        return Response(serializer.data)
