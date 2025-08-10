from rest_framework import serializers
from .models import Category, Transaction
from django.contrib.auth import get_user_model

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email')

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'
        read_only_fields = ('user',)

class TransactionSerializer(serializers.ModelSerializer):
    category_name = serializers.SerializerMethodField()
    note = serializers.CharField(source='description', allow_blank=True, required=False)
    
    class Meta:
        model = Transaction
        fields = ('id', 'user', 'category', 'category_name', 'date', 'amount', 'type', 'description', 'note', 'is_recurring', 'created_at')
        read_only_fields = ('user', 'created_at', 'category_name')
        extra_kwargs = {
            'description': {'required': False, 'allow_blank': True},
        }
    
    def get_category_name(self, obj):
        if obj.category:
            return obj.category.name
        return None