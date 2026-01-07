from django.shortcuts import render,get_object_or_404,redirect
from django.http import JsonResponse
# from django.views.decorators.csrf import csrf_protect,csrf_exempt
# from django.views.decorators.http import require_POST
from django.utils.dateparse import parse_datetime
from django.db import transaction
from rest_framework.parsers import MultiPartParser
from rest_framework.decorators import api_view, parser_classes, permission_classes
from rest_framework import viewsets,generics,status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.hashers import check_password
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from .pagination import StandardResultsSetPagination
from rest_framework.generics import ListAPIView
import csv
import pandas as pd
import io

from CredGoMenu.models import (Tellecalers, SocialMediaHandls,SupportOption, TrendingVideo, ReviewFeedback,Notification, SliderBanner , LoanProject, LeadsData,State, District, City, Pincode, AadhaarKYC,PANKYC,BankKYC, LoanLeadData)
from .forms import LeadForm
from CredGoMenu.serializers import TellecallerListSerializer,TellecallerCreateSerializer,TellecallerUpdateSerializer, SocialMediaHandlSerializer, SupportOptionSerializers, TrendingVideosSerializers,ReviewFeedbackSerializers, NotificationSerializers, SliderBannerSerializers, LoanProjectSerializers, LeadResponseSerializer,LeadsListSerializer,AadhaarSerializers,PanKYCSerializers,BankYCSerializers,UserSerializers,LoanLeadsDataSerializers



# @csrf_exempt
# @require_POST

@api_view(['POST'])
@permission_classes([AllowAny])
def login_api(request):
    loginid=request.data.get('loginid')
    password=request.data.get('password')

    if not loginid or not password:
        return Response(
            {"msg": "Login ID and Password are required"},
            status=400
        )

    user=authenticate(username=loginid, password=password)

    if user is None:
        return Response({"msg":"Invalid username of password"}, status=400)
    refresh=RefreshToken.for_user(user)

    return Response({
        "msg":"Login Successful",
        "access":str(refresh.access_token),
        "refresh":str(refresh),
        "user":{
            "id":user.id,
            "username":user.username,
            "email":user.email,
        }
    })

@api_view(['POST'])
@permission_classes([AllowAny])
@transaction.atomic
def submit_lead_response(request):

    tellecalers_id = request.data.get('tellecalers_id')
    lead_id = request.data.get('leads_id')
    response_val = request.data.get('response')
    reminder_str = request.data.get('reminder', None)

    if not tellecalers_id or not lead_id or not response_val:
        return Response(
            {"error": "tellecalers_id, leads_id and response are required"},
            status=400
        )

    try:
        tellecalers = Tellecalers.objects.get(pk=tellecalers_id)
        lead = LeadsData.objects.select_for_update().get(
            pk=lead_id,
            assigned_to=tellecalers
        )
    except Tellecalers.DoesNotExist:
        return Response({'error': 'Tellecalers not found'}, status=404)
    except LeadsData.DoesNotExist:
        return Response({'error': 'Leads not assigned to this staff'}, status=404)

    if lead.response and lead.response != "call_back_request":
        return Response(
            {'error': 'Customer Response Already submitted. cannot resubmit.'},
            status=400
        )

    # Save response
    lead.response = response_val

    if response_val == "call_back_request":
        if not reminder_str:
            return Response({'error': 'Reminder Required'}, status=400)
        reminder = parse_datetime(reminder_str)
        if not reminder:
            return Response({'error': 'Invalid reminder datetime format'}, status=400)
        lead.reminder = reminder
    else:
        lead.reminder = None

    lead.save()

    # ✅ NEXT LEAD ASSIGN
    next_lead = None
    if response_val != "call_back_request":
        next_lead = LeadsData.objects.select_for_update(skip_locked=True).filter(
            assigned_to__isnull=True,
            response__isnull=True
        ).order_by('leads_id').first()

        if next_lead:
            next_lead.assigned_to = tellecalers
            next_lead.save()

    if next_lead:
        return Response({
            'message': 'Response saved, new customer assigned',
            'next_lead': LeadResponseSerializer(next_lead).data
        })

    return Response({
        "message": "Response saved. No more unassigned customers or callback case."
    })

@api_view(['POST'])
@permission_classes([AllowAny])
@transaction.atomic
def upload_leads_file(request):
    print(">>> API HIT hua")   # ✅ Debug
    print(">>> FILES:", request.FILES)  

    tellecaler_list = list(Tellecalers.objects.all())
    print(tellecaler_list, "telecaller list")

    if not tellecaler_list:
        return Response({'error': "No tellecalers available"}, status=404)

    file_obj = request.FILES.get('file')
    if not file_obj:
        return Response({'error': 'Excel/CSV file is required with key "file"'}, status=400)
    
    rows = []

    # ✅ Excel file (.xlsx)
    if file_obj.name.endswith('.xlsx'):
        df = pd.read_excel(file_obj)
        rows = df.to_dict(orient="records")

    # ✅ CSV file (.csv)
    else:
        decoded_file = file_obj.read().decode('utf-8').splitlines()
        reader = csv.DictReader(decoded_file)
        rows = list(reader)
    
    new_leads = []
    tellecaler_index = 0
    tellecaler_count = len(tellecaler_list)
    counter = 0

    for row in rows:
        # ✅ Ensure safe string conversion
        name = str(row.get('name', '')).strip() or "Unknown"
        number = str(row.get('number', '')).strip()

        if not number:  # agar number blank hai to skip
            continue

        assigned_tellecaler = None
        if counter < 10 * tellecaler_count:  # only first 10 per tellecaler assigned
            assigned_tellecaler = tellecaler_list[tellecaler_index]

        new_leads.append(
            LeadsData(
                name=name,
                number=number,
                assigned_to=assigned_tellecaler,
            )
        )

        counter += 1
        # move to next tellecaler after every 10 assigned
        if assigned_tellecaler and counter % 10 == 0:
            tellecaler_index = (tellecaler_index + 1) % tellecaler_count

    LeadsData.objects.bulk_create(new_leads)

    return Response(
        {"message": f"{len(new_leads)} customers uploaded. First 10-batch assigned to telecaller."},
        status=201
    )

@api_view(["GET"])
@permission_classes([AllowAny])
def get_lead_by_tellecaler(request, tellecaler_id):
    try:
        current_tellecaller = Tellecalers.objects.get(
            tellecalers_id=tellecaler_id
        )
    except Tellecalers.DoesNotExist:
        return Response({"error": "Tellecaler Not Found"}, status=404)

    # ✅ ALL assigned leads (ANY telecaller, response ho ya na ho)
    assigned_leads = LeadsData.objects.filter(
        assigned_to__isnull=False
    ).select_related("assigned_to").order_by("leads_id")

    # ✅ ALL unassigned leads
    unassigned_leads = LeadsData.objects.filter(
        assigned_to__isnull=True
    ).order_by("leads_id")

    # ✅ Assigned FIRST → Unassigned LAST
    combined_leads = list(assigned_leads) + list(unassigned_leads)

    return Response(
        {
            "staff": current_tellecaller.first_name,
            "stats": {
                "total_customers": LeadsData.objects.count(),
                "assigned_customers": assigned_leads.count(),
                "unassigned_customers": unassigned_leads.count(),
            },
            "leads": LeadsListSerializer(
                combined_leads,
                many=True,
                context={"request": request},
            ).data,
        },
        status=200,
    )



def loan_list(request):
    loans=LoanProject.objects.all()
    return render(request, "CredGoMenu/loan_list.html", {"loans": loans})


def loanProject_landing(request, pk):
    loan = get_object_or_404(LoanProject,pk=pk)

    if request.method=="POST":
        form=LeadForm(request.POST)
        if form.is_valid():
            lead=form.save(commit=False)
            lead.loan=loan
            lead.save()
            return render(request,"loan_list.html",{"loan": loan})
    else:
        form=LeadForm()

    return render(request, "LoanProject_lending.html", {"loan": loan, "form": form})


# creat loan lead 

@api_view(["POST"])
@permission_classes([AllowAny])
def creat_loan_lead(request):
    serializer=LoanLeadsDataSerializers(data=request.data, context={'request': request})
    if serializer.is_valid():
        serializer.save()
        return Response({
             "message": "Loan Lead Created Successfully",
            "data": serializer.data
        },status=200,)
    return Response({"error":"lead is not created"},status=400,)

# create loan lead count api 
@api_view(["GET"])
@permission_classes([AllowAny])
def loan_lead_count(request,loan_id):
    try:
        loan=LoanProject.objects.get(loanproject_id=loan_id)
    except LoanProject.DoesNotExist:
        return JsonResponse ({'error':'loan not found'},status=404)
    data={
        "loan_id":loan.loanproject_id,
        "loan_name":loan.loan_name,
        "leads_count":loan.leads.count(),
        "leads":[
            {
            "id":lead.leads_id,
            "name":lead.name,
            "number":lead.number,
            "city":lead.city
            }
            for lead in loan.leads.all()
        ]

    }
    return JsonResponse(data, safe=False, json_dumps_params={'indent': 4})

# LoanLeadData viewsets

class LoanLeadsDataView(viewsets.ModelViewSet):
    queryset=LoanLeadData.objects.all()
    serializer_class=LoanLeadsDataSerializers

# Tellecalers viewsets

# class TellecalersView(viewsets.ModelViewSet):
#     queryset=Tellecalers.objects.all()
#     serializer_class= TellecalerSerializer


# -----------------------# Telleaclers API's Works --------------------------

class TellecallerListAPI(ListAPIView):
    queryset = Tellecalers.objects.all().order_by("-created_at")
    serializer_class =TellecallerListSerializer
    pagination_class=StandardResultsSetPagination


@api_view(['POST'])
@permission_classes([AllowAny])
def create_tellecaller(request):
    serializer = TellecallerCreateSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        
        return Response({"message": "Tellecaler Create Successfully","data":serializer.data}, status=201)
    return Response({"error":"Validation failed","details":serializer.errors},status=400)
    


@api_view(["PATCH"])
@permission_classes([AllowAny])
def update_tellecaller(request , pk):
    tellecaller = get_object_or_404(Tellecalers , pk=pk)

    serializer = TellecallerUpdateSerializer(
        tellecaller,
        data = request.data,
        partial=True
    )

    if serializer .is_valid():
        serializer.save()
        return Response(
                        {
                "message": "Tellecaller updated successfully",
                "data": serializer.data
            },
            status=status.HTTP_200_OK
        )
    return Response(
    serializer.errors,
    status=status.HTTP_400_BAD_REQUEST
    )



@api_view(["DELETE"])
@permission_classes([AllowAny])
def delete_tellecaller (request, pk):
    try:
        tellcaller =Tellecalers.objects.get(pk=pk)
        tellcaller.delete()
        return Response(
            {"message":"Tellecaller Deleted Successfully"},
            status=status.HTTP_204_NO_CONTENT
        )
    except Tellecalers.DoesNotExist:
        return Response(
            {"error": "Tellecaller not found"},
            status=status.HTTP_404_NOT_FOUND

        )


class AadhaarView(viewsets.ModelViewSet):
    queryset=AadhaarKYC.objects.all()
    serializer_class= AadhaarSerializers


class PANView(viewsets.ModelViewSet):
    queryset=PANKYC.objects.all()
    serializer_class= PanKYCSerializers


class BankView(viewsets.ModelViewSet):
    queryset=BankKYC.objects.all()
    serializer_class= BankYCSerializers

# SocialMediaHandls viewsets

class SocialMediaHandleView(viewsets.ModelViewSet):
    queryset= SocialMediaHandls.objects.all()
    serializer_class= SocialMediaHandlSerializer


# SupportOption viewsets

class SupportOptionView(viewsets.ModelViewSet):
    queryset = SupportOption.objects.all()
    serializer_class = SupportOptionSerializers


# TrendingVideo viewsets

class TrendingVideoView(viewsets.ModelViewSet):
    queryset = TrendingVideo.objects.all()
    serializer_class = TrendingVideosSerializers

# ReviewFeedback viewsets

class ReviewFeedbackView(viewsets.ModelViewSet):
    queryset = ReviewFeedback.objects.all()
    serializer_class = ReviewFeedbackSerializers


# Notification viewsets

class NotificationView(viewsets.ModelViewSet):
    queryset = Notification.objects.all()
    serializer_class= NotificationSerializers

  
# Sliderbanner  viewsets

class SliderBannerView(viewsets.ModelViewSet):
    queryset = SliderBanner.objects.all()
    serializer_class= SliderBannerSerializers


# LoanProject viewsets


def get_districts(request):
    state_id = request.GET.get("state")
    qs = District.objects.filter(state_id=state_id)
    data = list(qs.values("id", "name"))
    return JsonResponse(data, safe=False)


def get_cities(request):
    district_id = request.GET.get("district")
    qs = City.objects.filter(district_id=district_id)
    data = list(qs.values("id", "name"))
    return JsonResponse(data, safe=False)


def get_pincodes(request):
    state = request.GET.get("state")
    district = request.GET.get("district")
    city = request.GET.get("city")

    qs = Pincode.objects.all()

    if city:
        qs = qs.filter(city_id=city)
    elif district:
        qs = qs.filter(city__district_id=district)
    elif state:
        qs = qs.filter(city__district__state_id=state)

    data = list(qs.values("id", "code"))
    return JsonResponse(data, safe=False)



class LoanProjectView(viewsets.ModelViewSet):
    queryset = LoanProject.objects.all()
    serializer_class= LoanProjectSerializers


# LeadsData viewsets

class LeadsDataView(viewsets.ModelViewSet):
    queryset = LeadsData.objects.all()
    serializer_class = LoanLeadsDataSerializers


# user viewsets

class UserView(viewsets.ModelViewSet):
    queryset=User.objects.all()
    serializer_class=UserSerializers
