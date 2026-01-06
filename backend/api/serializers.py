
from rest_framework import serializers
from .models import User, TodoList, TodoItem


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            "id",
            "firebase_uid",
            "email",
            "name",
            "picture",
            "role",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]


class TodoItemSerializer(serializers.ModelSerializer):
    # owner: 必须等于 todo_list.owner（只读，由后端自动赋值）
    owner = UserSerializer(read_only=True)
    
    # assignee: 被分配的用户（保留用于未来扩展）
    assignee = UserSerializer(read_only=True)

    class Meta:
        model = TodoItem
        fields = [
            "id",
            "todo_list",
            "content",
            "is_completed",
            "owner",  # 必须等于 todo_list.owner
            "assignee",  # 被分配者（可选）
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "owner", "created_at", "updated_at"]


class TodoListSerializer(serializers.ModelSerializer):
    owner = UserSerializer(read_only=True)

    class Meta:
        model = TodoList
        fields = [
            "id",
            "title",
            "description",
            "owner",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "owner", "created_at", "updated_at"]
