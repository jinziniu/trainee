"""
Django management command to fix TodoItem owners for existing data.

Usage:
    python manage.py fix_todoitem_owners

This command will:
1. Find all TodoItems without owner
2. Set their owner to the TodoList's owner (TodoItem.owner must equal todo_list.owner)
3. If TodoList has no owner, use the first admin user
4. If no admin exists, leave it as None (will show as "Unknown" in UI)
"""

from django.core.management.base import BaseCommand
from api.models import TodoItem, User


class Command(BaseCommand):
    help = 'Fix TodoItem owners for existing data'

    def handle(self, *args, **options):
        # 获取所有 owner 为 None 的 TodoItem
        items_without_owner = TodoItem.objects.filter(owner__isnull=True)
        
        total_count = items_without_owner.count()
        self.stdout.write(f'Found {total_count} TodoItem(s) without owner')
        
        if total_count == 0:
            self.stdout.write(self.style.SUCCESS('No items to fix!'))
            return
        
        # 尝试获取第一个 admin 用户作为 fallback
        admin_user = User.objects.filter(role='admin').first()
        
        fixed_count = 0
        skipped_count = 0
        
        for item in items_without_owner:
            # TodoItem.owner 必须等于 todo_list.owner
            if item.todo_list and item.todo_list.owner:
                item.owner = item.todo_list.owner
                item.save()
                fixed_count += 1
                self.stdout.write(
                    f'Fixed item {item.id}: set owner to todo_list.owner ({item.todo_list.owner.email})'
                )
            elif admin_user:
                # 如果 list 也没有 owner，使用 admin 用户
                item.owner = admin_user
                item.save()
                fixed_count += 1
                self.stdout.write(
                    f'Fixed item {item.id}: set owner to admin {admin_user.email}'
                )
            else:
                # 如果都没有，留空（会在 UI 显示 Unknown）
                skipped_count += 1
                self.stdout.write(
                    self.style.WARNING(
                        f'Skipped item {item.id}: no owner available (will show as Unknown)'
                    )
                )
        
        self.stdout.write(
            self.style.SUCCESS(
                f'\nCompleted! Fixed: {fixed_count}, Skipped: {skipped_count}'
            )
        )

