from django.contrib import admin
from django.urls import path
from api.views import (
    hello,
    auth_me,
    UserViewSet,
    TodoListViewSet,
    TodoItemViewSet,
)
from django.urls import path, include
from rest_framework.routers import DefaultRouter


router = DefaultRouter()
router.register(r"users", UserViewSet, basename="user")
router.register(r"todo-lists", TodoListViewSet, basename="todo-list")
router.register(r"todo-items", TodoItemViewSet, basename="todo-item")

urlpatterns = [
     path('admin/', admin.site.urls),
    path("hello/", hello),
    path("auth_me/", auth_me),
    path("api/", include(router.urls)),
]

