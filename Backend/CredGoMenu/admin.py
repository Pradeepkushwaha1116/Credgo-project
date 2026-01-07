from django.contrib import admin
from django.urls import path
from django.utils.html import format_html
# from django.contrib.auth.admin import UserAdmin
from import_export import resources
from import_export.admin import ImportExportModelAdmin
from CredGoMenu.models import Tellecalers ,SocialMediaHandls, SupportOption,TrendingVideo,ReviewFeedback,Notification,SliderBanner, LoanProject, LeadsData,User,AadhaarKYC, PANKYC,BankKYC,LoanLeadData



# Tellecalers admin

class TellecalersAdmin(admin.ModelAdmin):
    list_display=("tellecalers_id","first_name", "last_name","email","mobile_no" ,"pincode", "city","status")
    search_fields=("email", "city")

    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.order_by('tellecalers_id')
    # list_filter=("city", "state")


# class AddhaarKYCAdmin(admin.ModelAdmin):
#     list_display = ("aadhaar_id","aadhaar_number","name_as_aadhaar")

# class PANKYCAdmin(admin.ModelAdmin):
#     list_display = ("pan_id","pan_number","name_as_pan")

# class BankKYCAdmin(admin.ModelAdmin):
#     list_display = ("bank_id","bank_name"," account_holder_name","account_number","ifsc_code ")

# --------------------------------------------------------------------------------------------------

# SupportDetails admin

class SupportDetailsHandlsAdmin(admin.ModelAdmin):
    list_display=("name", "link", "icon", "status")
    search_fields=["name"]


# ------------------------------------------------------------------------------------------------------

# SupportOption admin

class SupportOptionAdmin(admin.ModelAdmin):
    list_display = ('title_name', 'category', 'contact_info', 'status', 'created_at')
    search_fields = ('title_name', 'category')


# -------------------------------------------------------------------------------------------------------------

# TrendingVideo admin

class TrendingVideoAdmin(admin.ModelAdmin):
    list_display =('title_name', 'description','video_link', 'status')

# ------------------------------------------------------------------------------------------------------------------


# ReviewFeedback admin

class RevieFeedbackwAdmin(admin.ModelAdmin):
    list_display=('title', 'name', 'image', 'video','status')
    search_fields=('title','name')

# ------------------------------------------------------------------------------------------------------------------

# Notification admin

class NotificationAdmin(admin.ModelAdmin):
    list_display = ('title', 'status', 'display_at', 'created_at')
    # list_filter = ('status',)
    search_fields = ('title', 'description')
    readonly_fields = ('created_at', 'updated_at')

# ------------------------------------------------------------------------------------------------------------------

# SliderBanner admin

class SliderBannerAdmin(admin.ModelAdmin):
    list_display = ("title", "status", "created_at", "updated_at")
    # list_filter = ("status", "created_at")
    search_fields = ("title", "description")
    readonly_fields = ("created_at", "updated_at")
    list_editable = ("status",)

# ---------------------------------------------------------------------------------------------------------------------
# LoanProject admin

class LaonProjectAdmin(admin.ModelAdmin):
    readonly_fields = ["cibil_max_score","apply_link"]
    list_filter = ("loan_category", "state", "district", "city")
    fieldsets = (
        ("Loan Details", {
            "fields": ("loan_name", "loan_category", "cibil_min_score", "cibil_max_score", "minus_1_cibil_accepted")
        }),
        ("Amount", {
            "fields": ("loan_amount_min", "loan_amount_max")
        }),
        ("Location", {
            "fields": ("state", "district", "city", "pincode")
        }),
        ("Eligibility", {
            "fields": ("age_min", "age_max", "employment_type", "salary_min")
        }),
        ("Lender Info", {
            "fields": ("lender_name", "lender_about", "special_offers")
        }),
        ("Other", {
            "fields": ("interest_rate", "tenure_options", "documents_required")
        }),
        ("loan",{
            "fields":("image","landing_link")
        })
    )

    list_display = (
        'loan_name','apply_link','loan_category','loan_amount_min','loan_amount_max','cibil_min_score','cibil_max_score',
        'minus_1_cibil_accepted','interest_rate','lender_name','created_at',)

    # list_filter = ('loan_category','employment_type','minus_1_cibil_accepted',)
    search_fields = ['loan_name', 'lender_name']

    def apply_link(self , obj):
        if obj.pk:
            if obj.image:
                return format_html(
                '<a href="{}" target="_blank">'
                '<img src="{}" style="height:30px; width:auto;" />'
                '</a>',
                obj.landing_page_url,
                obj.image.url
                )
            else:
                return format_html(
                    '<a href="{}" target="_blank">Click_to_apply</a>',
                    obj.landing_page_url
                )


class LaonLeadsDataAdmin(admin.ModelAdmin):
    list_display = ('leads_id','name', 'number', 'city', 'loan')
    search_fields = ('name', 'number', 'city')

    
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        return qs.order_by('leads_id')



class LeadsDataResource(resources.ModelResource):
    class Meta:
        model = LeadsData
        exclude = ('leads_id',)     # import/export se hata do
        import_id_fields = ()
        js = ("static/js/callback_reminder.js",)  # custom JavaScript
        def clean(self):
            cleaned_data = super().clean()
            response = cleaned_data.get("response")
            reminder = cleaned_data.get("reminder")

            if response == "call_back_request" and not reminder:
                self.add_error("reminder", "Reminder is required for Call Back Request")

            return cleaned_data 

class LeadsDataAdmin(ImportExportModelAdmin):
    resource_class = LeadsDataResource
    list_display =('leads_id', 'name','number','assigned_to', 'tag','response')
    list_filter = ['assigned_to', 'response']



class UserAdmin(admin.ModelAdmin):
    list_display=('first_name','last_name','number','email','pancard_number','flat_Door_number','pincode','area','landmark','employment')


# # Register your model here 
admin.site.register(Tellecalers,TellecalersAdmin)
admin.site.register(SocialMediaHandls, SupportDetailsHandlsAdmin)
admin.site.register(SupportOption, SupportOptionAdmin)
admin.site.register(TrendingVideo, TrendingVideoAdmin)
admin.site.register(ReviewFeedback, RevieFeedbackwAdmin)
admin.site.register(Notification, NotificationAdmin)
admin.site.register(SliderBanner, SliderBannerAdmin)
admin.site.register(LoanProject, LaonProjectAdmin)
admin.site.register(LeadsData,LeadsDataAdmin )
admin.site.register(User,UserAdmin)
admin.site.register(LoanLeadData,LaonLeadsDataAdmin)
# admin.site.register(AadhaarKYC,AddhaarKYCAdmin)
# admin.site.register(BankKYC,BankKYCAdmin)
# admin.site.register(PANKYC,PANKYCAdmin)
# admin.site.register(District,DistricAdmin)
# admin.site.register(City, CityAdmin)
# admin.site.register(Pincode,PincodeAdmin)
admin.site.site_header = "CredGo Admin"







# class CustomTellecalers(UserAdmin):
#     model = Tellecalers
#     list_display = ("email", "first_name","last_name", "is_staff", "is_active")
#     list_filter = ("is_staff", "is_active",)
#     ordering = ("email",)

#     fieldsets = (
#         (None, {"fields": ("email", "password")}),
#         ("Personal Info", {"fields": ["first_name"]}),
#         ("Permissions", {"fields": ("is_staff", "is_active", "is_superuser", "groups", "user_permissions")}),
#     )

#     add_fieldsets = (
#         (None, {
#             "classes": ("wide",),
#             "fields": ("email", "username", "password1", "password2", "is_staff", "is_active")}
#         ),
#     )
#     search_fields = ("email",)

# admin.site.register(Tellecalers, CustomTellecalers)

