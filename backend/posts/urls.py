from django.urls import path

from .views import (
    ApplyToPostView,
    MyAppliedPostIdsView,
    MyApplicationsListView,
    PostAllView,
    PostApplicationsListView,
    PostDetailView,
    PostLatestView,
    PostListCreateView,
    PostPublicDetailView,
)

urlpatterns = [
    path("", PostListCreateView.as_view(), name="post-list-create"),
    path("applied-ids/", MyAppliedPostIdsView.as_view(), name="my-applied-ids"),
    path("my-applications/", MyApplicationsListView.as_view(), name="my-applications"),
    path("latest/", PostLatestView.as_view(), name="post-latest"),
    path("all/", PostAllView.as_view(), name="post-all"),
    path("public/<int:pk>/", PostPublicDetailView.as_view(), name="post-public-detail"),
    path("<int:pk>/apply/", ApplyToPostView.as_view(), name="post-apply"),
    path("<int:pk>/applications/", PostApplicationsListView.as_view(), name="post-applications"),
    path("<int:pk>/", PostDetailView.as_view(), name="post-detail"),
]
