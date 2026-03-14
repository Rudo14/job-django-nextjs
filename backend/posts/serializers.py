from rest_framework import serializers

from .models import Application, Post, Tag


class PostSerializer(serializers.ModelSerializer):
    tags = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = [
            "id",
            "company_name",
            "company_email",
            "description",
            "tags",
            "location",
            "work_type",
            "language",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["created_at", "updated_at"]

    def get_tags(self, obj):
        return list(obj.tags.values_list("name", flat=True))


class PostCreateSerializer(serializers.ModelSerializer):
    tags = serializers.ListField(child=serializers.CharField(max_length=100), allow_empty=True)

    class Meta:
        model = Post
        fields = ["company_name", "company_email", "description", "tags", "location", "work_type", "language"]

    def create(self, validated_data):
        tag_names = validated_data.pop("tags", []) # list of tag names [react, python]
        validated_data["created_by"] = self.context["request"].user
        post = super().create(validated_data) # Post object with id 10
        tag_objs = []
        for name in tag_names:
            name = (name or "").strip()
            if name:
                tag, _ = Tag.objects.get_or_create(name=name) # Tag object with id 1
                tag_objs.append(tag)

        # tag_objs = list of Tag objects [Tag<react>, Tag<python>]

        post.tags.set(tag_objs)
        return post


class ApplicationSerializer(serializers.ModelSerializer):
    applicant_email = serializers.EmailField(source="applicant.email", read_only=True)
    applicant_name = serializers.SerializerMethodField()

    class Meta:
        model = Application
        fields = ["id", "applicant_email", "applicant_name", "created_at"]

    def get_applicant_name(self, obj):
        parts = [obj.applicant.first_name or "", obj.applicant.last_name or ""]
        name = " ".join(p for p in parts if p).strip()
        return name or obj.applicant.email


class MyApplicationSerializer(serializers.ModelSerializer):
    """For individual user's applied list: post data + when they applied."""

    post = serializers.SerializerMethodField()
    applied_at = serializers.DateTimeField(source="created_at", read_only=True)

    class Meta:
        model = Application
        fields = ["post", "applied_at"]

    def get_post(self, obj):
        return PostSerializer(obj.post).data
