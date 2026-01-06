# Data migration: Fix existing TodoItem.owner = None
# Set owner to todo_list.owner for items without owner

from django.db import migrations


def fix_todoitem_owners(apps, schema_editor):
    """
    修复旧数据：将 owner=None 的 TodoItem 的 owner 设置为所属 TodoList 的 owner
    TodoItem.owner 必须等于 todo_list.owner
    """
    TodoItem = apps.get_model('api', 'TodoItem')
    User = apps.get_model('api', 'User')
    
    # 获取所有 owner 为 None 的 TodoItem
    items_without_owner = TodoItem.objects.filter(owner__isnull=True)
    
    admin_user = None
    try:
        # 尝试获取第一个 admin 用户作为 fallback（如果 todo_list 也没有 owner）
        admin_user = User.objects.filter(role='admin').first()
    except Exception:
        pass
    
    fixed_count = 0
    for item in items_without_owner:
        # TodoItem.owner 必须等于 todo_list.owner
        if item.todo_list and item.todo_list.owner:
            item.owner = item.todo_list.owner
            item.save()
            fixed_count += 1
        elif admin_user:
            # 如果 list 也没有 owner，使用 admin 用户（极端情况）
            item.owner = admin_user
            item.save()
            fixed_count += 1
        # 如果都没有，留空（会在 UI 显示 Unknown）
    
    print(f"Fixed {fixed_count} TodoItem(s) without owner (set to todo_list.owner)")


def reverse_fix(apps, schema_editor):
    # 反向迁移：将 owner 设为 None（如果需要回滚）
    pass


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0002_add_owner_to_todoitem'),
    ]

    operations = [
        migrations.RunPython(fix_todoitem_owners, reverse_fix),
    ]

