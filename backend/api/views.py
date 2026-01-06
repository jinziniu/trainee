# views.py
from firebase_admin import auth as firebase_auth

from rest_framework import viewsets, permissions, status, exceptions
from rest_framework.decorators import api_view, action
from rest_framework.response import Response

from .models import User, TodoList, TodoItem
from .serializers import UserSerializer, TodoListSerializer, TodoItemSerializer


ADMIN_EMAILS = ["admin@example.com"]



class FirebaseAuthentication:


    def authenticate(self, request):
        auth_header = request.headers.get("Authorization", "")

        if not auth_header.startswith("Bearer "):
            raise exceptions.AuthenticationFailed("Missing or invalid Authorization header")

        id_token = auth_header.split(" ", 1)[1]

        try:
            decoded = firebase_auth.verify_id_token(id_token)
        except Exception:
            raise exceptions.AuthenticationFailed("Invalid Firebase ID token")

        email = decoded.get("email")
        firebase_uid = decoded.get("uid")
        role = User.ROLE_ADMIN if email in ADMIN_EMAILS else User.ROLE_USER

   
        user, created = User.objects.get_or_create(
            firebase_uid=firebase_uid,
            defaults={
                "email": email,
                "name": decoded.get("name"),
                "picture": decoded.get("picture"),
                "role": role,
            },
        )

        changed = False
        if user.role != role:
            user.role = role
            changed = True
        if decoded.get("name") and user.name != decoded.get("name"):
            user.name = decoded.get("name")
            changed = True
        if decoded.get("picture") and user.picture != decoded.get("picture"):
            user.picture = decoded.get("picture")
            changed = True
        if changed:
            user.save()

        return user


auth_helper = FirebaseAuthentication()



@api_view(["GET"])
def hello(request):
    return Response({"message": "Django backend is running!"})


@api_view(["GET"])
def auth_me(request):
    """
    前端用这个接口检查当前 token 是否有效，并拿到用户信息。
    GET /auth_me
    Header: Authorization: Bearer <idToken>
    """
    try:
        user = auth_helper.authenticate(request)
    except exceptions.AuthenticationFailed as e:
        return Response({"detail": str(e)}, status=status.HTTP_401_UNAUTHORIZED)

    data = UserSerializer(user).data
    return Response({"authenticated": True, "user": data})



class IsFirebaseUser(permissions.BasePermission):
    """
    确保 request 里是我们的 User 模型（通过 Firebase 认证进入的）。
    每个 ViewSet 的 list/create/update/delete 会先跑这个。
    """

    def has_permission(self, request, view):
        user = getattr(request, "db_user", None)
        return isinstance(user, User)


class IsOwnerOrAdmin(permissions.BasePermission):
    """
    权限检查：owner 或 admin 可以操作。
    对于 TodoItem：
    - item.owner（创建者）可以操作
    - list.owner（列表所有者）可以操作
    - admin 可以操作
    """

    def has_permission(self, request, view):
        user = getattr(request, "db_user", None)
        return isinstance(user, User)

    def has_object_permission(self, request, view, obj):
        user = getattr(request, "db_user", None)
        if not isinstance(user, User):
            return False

        if user.role == User.ROLE_ADMIN:
            return True

        if isinstance(obj, TodoList):
            return obj.owner_id == user.id

        if isinstance(obj, TodoItem):
            # item.owner（创建者）可以操作
            is_item_owner = obj.owner_id == user.id if obj.owner_id else False
            # list.owner（列表所有者）可以操作
            is_list_owner = obj.todo_list.owner_id == user.id
            return is_item_owner or is_list_owner

        return False


class IsAdminOrReadSelf(permissions.BasePermission):
 

    def has_permission(self, request, view):
        user = getattr(request, "db_user", None)
        if not isinstance(user, User):
            return False

        if view.action == "list":
            return user.role == User.ROLE_ADMIN

        return True

    def has_object_permission(self, request, view, obj):
        user = getattr(request, "db_user", None)
        if not isinstance(user, User):
            return False

        if user.role == User.ROLE_ADMIN:
            return True

        if isinstance(obj, User):
            return obj.id == user.id

        return False



class FirebaseAuthenticatedViewSet(viewsets.ModelViewSet):


    def initial(self, request, *args, **kwargs):
        try:
            user = auth_helper.authenticate(request)
        except exceptions.AuthenticationFailed as e:
            raise exceptions.AuthenticationFailed(detail=str(e))

        request.db_user = user

        return super().initial(request, *args, **kwargs)



class UserViewSet(FirebaseAuthenticatedViewSet):
    queryset = User.objects.all().order_by("email")
    serializer_class = UserSerializer
    permission_classes = [IsFirebaseUser, IsAdminOrReadSelf]

    @action(detail=False, methods=["get"])
    def me(self, request):
        
        user = request.db_user
        serializer = self.get_serializer(user)
        return Response(serializer.data)


class TodoListViewSet(FirebaseAuthenticatedViewSet):
    serializer_class = TodoListSerializer
    permission_classes = [IsFirebaseUser, IsOwnerOrAdmin]

    def get_queryset(self):
        user = self.request.db_user
        qs = TodoList.objects.all()
        if user.role == User.ROLE_ADMIN:
            return qs
        return qs.filter(owner=user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.db_user)


class TodoItemViewSet(FirebaseAuthenticatedViewSet):
    serializer_class = TodoItemSerializer
    permission_classes = [IsFirebaseUser, IsOwnerOrAdmin]

    def get_queryset(self):
        user = self.request.db_user
        qs = TodoItem.objects.select_related("todo_list", "owner", "assignee")
        if user.role == User.ROLE_ADMIN:
            return qs
        return qs.filter(todo_list__owner=user)

    def perform_create(self, serializer):
        todo_list = serializer.validated_data["todo_list"]
        user = self.request.db_user
        if user.role != User.ROLE_ADMIN and todo_list.owner_id != user.id:
            raise exceptions.PermissionDenied("You cannot add items to this list.")
        
        # 强制设置 owner = todo_list.owner（TodoItem.owner 必须等于 TodoList.owner）
        # 忽略前端传入的 owner（防止越权）
        serializer.save(owner=todo_list.owner)
    
    def perform_update(self, serializer):
        # 如果允许更新 todo_list，同步更新 owner = 新 todo_list.owner
        if "todo_list" in serializer.validated_data:
            new_todo_list = serializer.validated_data["todo_list"]
            serializer.save(owner=new_todo_list.owner)
        else:
            serializer.save()
