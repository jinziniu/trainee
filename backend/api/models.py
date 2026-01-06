from django.db import models


class User(models.Model):
    ROLE_USER = "user"
    ROLE_ADMIN = "admin"
    ROLE_CHOICES = [
        (ROLE_USER, "User"),
        (ROLE_ADMIN, "Admin"),
    ]

    firebase_uid = models.CharField(max_length=128, unique=True)

    email = models.EmailField(unique=True)
    name = models.CharField(max_length=256, blank=True, null=True)
    picture = models.URLField(blank=True, null=True)


    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default=ROLE_USER,
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.email

    class Meta:
        ordering = ["email"]


class TodoList(models.Model):
    title = models.CharField(max_length=256)
    description = models.TextField(blank=True, null=True)

    owner = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="todo_lists",
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

    class Meta:
        ordering = ["-created_at"]


class TodoItem(models.Model):
    todo_list = models.ForeignKey(
        TodoList,
        on_delete=models.CASCADE,
        related_name="items",
    )

    content = models.CharField(max_length=512)
    is_completed = models.BooleanField(default=False)

    # owner: 必须等于 todo_list.owner（TodoList 的所有者）
    owner = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="owned_todo_items",
        null=True,  # 暂时允许为空，用于兼容旧数据，迁移后改为 null=False
        blank=True,
    )

    # assignee: 被分配的用户（保留用于未来扩展）
    assignee = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="assigned_items",
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.content[:40]}"

    class Meta:
        ordering = ["-created_at"]
