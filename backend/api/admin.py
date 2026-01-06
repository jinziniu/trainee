# admin.py
from django.contrib import admin
from .models import User, TodoList, TodoItem


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ("id", "email", "firebase_uid", "role", "created_at")
    search_fields = ("email", "firebase_uid")


@admin.register(TodoList)
class TodoListAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "owner", "created_at")
    search_fields = ("title", "owner__email")
    list_filter = ("created_at",)


@admin.register(TodoItem)
class TodoItemAdmin(admin.ModelAdmin):
    list_display = ("id", "content", "todo_list", "assignee", "is_completed")
    search_fields = ("content", "todo_list__title", "assignee__email")
    list_filter = ("is_completed",)
