from django.contrib import admin
from django.conf import settings
from django.conf.urls.static import static
from .import views
from django.urls import path, include
from CredGoMenu.views import TellecallerListAPI,create_tellecaller,update_tellecaller,delete_tellecaller,SocialMediaHandleView,SupportOptionView, TrendingVideoView, ReviewFeedbackView, NotificationView, SliderBannerView, LoanProjectView, LeadsDataView,AadhaarView,PANView,BankView,get_cities,get_districts,get_pincodes,UserView,loanProject_landing,LoanLeadsDataView,creat_loan_lead,loan_lead_count
from rest_framework import routers

routers= routers.DefaultRouter()
routers.register(r'SocialMediaHandls',SocialMediaHandleView),
routers.register(r'SupportOption',SupportOptionView ),
routers.register(r'TrendingVideo', TrendingVideoView),
routers.register(r'ReviewFeedback', ReviewFeedbackView)
routers.register(r'Notification', NotificationView)
routers.register(r'SliderBanner', SliderBannerView)
routers.register(r'LoanProject', LoanProjectView)
routers.register(r'LeadsData', LeadsDataView)
routers.register(r'AadharKYC',AadhaarView)
routers.register(r'PanKYC', PANView)
routers.register(r'BankKYC',BankView)
routers.register(r'User',UserView)
routers.register(r'LoanLeadsData',LoanLeadsDataView)

urlpatterns =[

    path('',include(routers.urls)),
    # path('chaining/', include('smart_selects.urls')),  # 👈 required
    path("tellecallers/",TellecallerListAPI.as_view(),name="tellecaller-list"),
    path("tellecallers/create/",create_tellecaller, name="create_tellecaller"),
    path("tellecallers/<int:pk>/",update_tellecaller, name="update_tellecaller"),
    path("tellecallers/<int:pk>/delete/",delete_tellecaller, name="delete_tellecaller"),

    path("login/", views.login_api),
    path("admin/get-districts/", get_districts, name="get_districts"),
    path("admin/get-cities/", get_cities, name="get_cities"),
    path("admin/get-pincodes/", get_pincodes, name="get_pincodes"),
    path("submit-lead-response/",views.submit_lead_response, name='submit-lead-response'),
    path("upload-leads-csv/", views.upload_leads_file,name="upload-leads-csv"),
    path("tellecaler/<int:tellecaler_id>/leads/", views.get_lead_by_tellecaler, name="tellecaler-customer"),
    path('loan/<int:pk>/', views.loanProject_landing, name="loanProject_landing"),
    path('creat-loan-lead',creat_loan_lead,name="creat_loan_lead"),
    path('loan-lead-count/<int:loan_id>/',loan_lead_count,name='loan_lead_count')
    
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    # urlpatterns += static(settings.STATIC_URL, document_root=settings.STATICFILES_DIRS[0])