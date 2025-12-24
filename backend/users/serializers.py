from rest_framework import serializers
from .models import User, College

class CollegeSerializer(serializers.ModelSerializer):
    class Meta:
        model = College
        fields = '__all__'

class UserSerializer(serializers.ModelSerializer):
    college_details = CollegeSerializer(source='college', read_only=True)
    college_id = serializers.PrimaryKeyRelatedField(
        queryset=College.objects.all(), source='college', write_only=True, required=False
    )

    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'password', 'first_name', 'last_name', 'college', 'college_id', 'college_details', 'phone_number', 'profile_picture')
        read_only_fields = ('id',)

    def create(self, validated_data):
        college = validated_data.pop('college', None)
        password = validated_data.pop('password')
        user = User(**validated_data)
        if college:
            user.college = college
        user.set_password(password)
        user.save()
        return user
