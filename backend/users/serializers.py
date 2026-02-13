from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import User

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = (
            'email',
            'phone',
            'password',
            'first_name',
            'last_name',
            'middle_name',
            'avatar',
        )
        
    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User.objects.create_user(**validated_data, password = password)
        return user
    
class UserSerializer(serializers.ModelSerializer):
    role = serializers.SerializerMethodField()
    class Meta:
        model = User
        fields = (
            'id',
            'email',
            'role',
            'phone',
            'first_name',
            'last_name',
            'middle_name',
            'avatar',
        )
        
    def get_role(self, obj):
        if obj.is_superuser:
            return "admin"
        if obj.groups.filter(name="moderator").exists():
            return "moderator"
        return "user"
        
class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = "email"