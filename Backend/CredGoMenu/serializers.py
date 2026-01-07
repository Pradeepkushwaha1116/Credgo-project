from rest_framework import serializers
from django.contrib.auth.hashers import make_password
from CredGoMenu.models import Tellecalers,SocialMediaHandls, SupportOption, TrendingVideo, ReviewFeedback, Notification,SliderBanner,LoanProject,LeadsData,AadhaarKYC,PANKYC,BankKYC,User,LoanLeadData

# Tellecalers serializers

class TellecallerCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tellecalers
        fields = [
            "first_name",
            "last_name",
            "mobile_no",
            "email",
            "current_address",
            "landmark",
            "city",
            "pincode",
            "distic",
            "state",
            "status",

        ]
        
        def validate_mobile_no(self, value):
            if len(value)<10:
                raise serializers.ValidationError("Mobile no. must be at least 10 digit")
            
            return value
        
        def validate_email(self, value):
            if Tellecalers.objects.filter(email=value).exists():
                raise serializers.ValidationError("This email is already register:")
            
            return value
    #     exclude =[
    #         "tellecalers_id",
    #         "created_at",
    #         "updated_at"
    #     ]
    # def create(self,validated_data):
    #     password =validated_data.get("password")
    #     confirm_password=validated_data.get("confirm_password")

    #     if password and confirm_password:
    #         if password != confirm_password:
    #             raise serializers.ValidationError(
    #                 {"password":"Password and Confirm Password do not match"}
    #             )
    #         validated_data['password']= make_password(password)
    #         validated_data['confirm_passwrod']=make_password(confirm_password)
    #     return super().create(validated_data)

class TellecallerUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tellecalers
        fields = [
            "first_name",
            "last_name",
            "mobile_no",
            "email",
            "current_address",
            "landmark",
            "city",
            "pincode",
            "distic",
            "state",
            "status",
        ]


        
        def validate_mobile_no(self, value):
            if len(value)<10:
                raise serializers.ValidationError("Mobile no. must be at least 10 digit")
            
            return value
        
        def validate_email(self, value):
            if Tellecalers.objects.filter(email=value).exists():
                raise serializers.ValidationError("This email is already register:")
            
            return value

class TellecallerListSerializer(serializers.ModelSerializer):
    id = serializers.IntegerField(source="tellecalers_id", read_only=True)
    name = serializers.SerializerMethodField()
    mobile = serializers.CharField(source="mobile_no")
    address = serializers.CharField(source="current_address")
    landmark = serializers.CharField() 
    district = serializers.CharField(source="distic")
    created_at = serializers.DateTimeField(format="%d-%m-%Y %I:%M %p")
    updated_at = serializers.DateTimeField(format="%d-%m-%Y %I:%M %p")

    class Meta:
        model = Tellecalers
        fields = [
            "id",
            "name",
            "mobile",
            "email",
            "city",
            "address",
            "landmark",
            "pincode",
            "district",
            "state",
            "status",
            "created_at",
            "updated_at"
        ]

    def get_name(self, obj):
        return f"{obj.first_name} {obj.last_name}"
    




class AadhaarSerializers(serializers.HyperlinkedModelSerializer):
    aadhaar_id= serializers.ReadOnlyField()
    class Meta:
        model= AadhaarKYC
        fields = "__all__"


class PanKYCSerializers(serializers.HyperlinkedModelSerializer):
    pan_id= serializers.ReadOnlyField()
    class Meta:
        model= PANKYC
        fields = "__all__"


class BankYCSerializers(serializers.HyperlinkedModelSerializer):
    bank_id= serializers.ReadOnlyField()
    class Meta:
        model= BankKYC
        fields = "__all__"


# SocialMediaHandls serializers

class SocialMediaHandlSerializer(serializers.HyperlinkedModelSerializer):
    socialmedia_id =serializers.ReadOnlyField()
    class Meta:
        model = SocialMediaHandls
        fields ="__all__"


# SupportOption serializers


class SupportOptionSerializers(serializers.HyperlinkedIdentityField):
    supportOption_id = serializers.ReadOnlyField()
    class Meta:
        model = SupportOption
        fields = "__all__"


# Trending Videos serializers

class TrendingVideosSerializers(serializers.HyperlinkedModelSerializer):
    trendingVideo_id = serializers.ReadOnlyField()
    class Meta:
        model = TrendingVideo
        fields = "__all__"

# ReviewFeedback serializers

class ReviewFeedbackSerializers(serializers.HyperlinkedModelSerializer):
    reviewFeedback_id = serializers.ReadOnlyField()
    class Meta:
        model = ReviewFeedback
        fields = "__all__"


# Notification serializers

class NotificationSerializers(serializers.HyperlinkedModelSerializer):
    notification_id =serializers.ReadOnlyField()
    class Meta:
        model= Notification
        fields = "__all__" 


# Sliderbanner serializers

class SliderBannerSerializers(serializers.HyperlinkedModelSerializer):
    sliderbanner_id =serializers.ReadOnlyField()
    class Meta:
        model = SliderBanner
        fields = "__all__" 

# LoanProject serializers

class LoanProjectSerializers(serializers.HyperlinkedModelSerializer):
    loanproject_id =serializers.ReadOnlyField()
    class Meta:
        model = LoanProject
        fields = "__all__" 


# LoanLeadData serializers
class LoanLeadsDataSerializers(serializers.ModelSerializer):
    # Make sure you accept loan ID
    loan = serializers.PrimaryKeyRelatedField(queryset=LoanProject.objects.all(), required=False, allow_null=True)

    class Meta:
        model = LoanLeadData
        fields = "__all__"



# LeadsData serializers 

class LeadResponseSerializer(serializers.HyperlinkedModelSerializer):
    class Meta:
        model = LeadsData
        fields =["response", "reminder"]

    def validate(self, data):
        response = data.get("response")
        reminder = data.get("reminder")

        if response == "call_back_request" and not reminder:
                raise serializers.ValidationError({
                    "reminder": "Reminder is required for Call Back Request"
                })

        return data
    
# serializers.py
class LeadsListSerializer(serializers.ModelSerializer):
    assigned_to = serializers.SerializerMethodField()
    class Meta:
        model = LeadsData
        fields = [
            "leads_id",
            "name",
            "number",
            "response",
            "reminder",
            "assigned_to"
        ]

    def get_assigned_to(self, obj):
        if obj.assigned_to:
            return {
                "id": obj.assigned_to.tellecalers_id,
                "name": obj.assigned_to.first_name
            }
        return None



# User serializers

class UserSerializers(serializers.HyperlinkedModelSerializer):
    class Meta:
        model=User
        fields="__all__"

        