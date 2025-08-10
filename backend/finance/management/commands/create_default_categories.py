from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from finance.models import Category

User = get_user_model()

class Command(BaseCommand):
    help = 'Create default categories for all users'

    def handle(self, *args, **options):
        default_categories = [
            # Income categories
            {'name': 'Salary', 'type': 'income'},
            {'name': 'Freelance', 'type': 'income'},
            {'name': 'Investment', 'type': 'income'},
            {'name': 'Business', 'type': 'income'},
            {'name': 'Other Income', 'type': 'income'},
            
            # Expense categories
            {'name': 'Food & Dining', 'type': 'expense'},
            {'name': 'Transportation', 'type': 'expense'},
            {'name': 'Shopping', 'type': 'expense'},
            {'name': 'Bills & Utilities', 'type': 'expense'},
            {'name': 'Entertainment', 'type': 'expense'},
            {'name': 'Healthcare', 'type': 'expense'},
            {'name': 'Education', 'type': 'expense'},
            {'name': 'Travel', 'type': 'expense'},
            {'name': 'Other Expenses', 'type': 'expense'},
        ]

        users = User.objects.all()
        created_count = 0

        for user in users:
            for cat_data in default_categories:
                # Check if category already exists for this user
                if not Category.objects.filter(user=user, name=cat_data['name']).exists():
                    Category.objects.create(
                        user=user,
                        name=cat_data['name'],
                        type=cat_data['type']
                    )
                    created_count += 1

        self.stdout.write(
            self.style.SUCCESS(f'Successfully created {created_count} default categories for {users.count()} users')
        )
