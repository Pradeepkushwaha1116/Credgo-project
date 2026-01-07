from django.db import models
# from django.contrib.auth.models import AbstractUser
from django.utils import timezone 
from django.core.exceptions import ValidationError
from django.core.validators import MinValueValidator, MaxValueValidator
from PIL import Image 
from django .urls import reverse



# Tellecalers data 

class Tellecalers(models.Model):
    tellecalers_id=models.AutoField(primary_key=True)
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    mobile_no = models.CharField(max_length=15, unique=True)  # Unique mobile no.
    email = models.EmailField(unique=True)  # Email should be unique
    current_address = models.TextField()
    landmark = models.CharField(max_length=255, null=True, blank=True)
    city = models.CharField(max_length=100, blank=True, null=True)
    pincode = models.CharField(max_length=6, null=True, blank=True)
    distic=models.CharField(max_length=150,blank=True, null=True)
    state =models.CharField(max_length=150,blank=True, null=True)
    password=models.CharField(max_length=150,blank=True, null=True)
    confirm_password=models.CharField(max_length=150,blank=True, null=True)
    status = models.CharField(max_length=20, default='pending', choices=[ ('pending', 'Pending'),
                                                                        ('active', 'Active'),
                                                                        ('inactive', 'Inactive'),
                                                                        ])

    created_at = models.DateTimeField(auto_now_add=True )  # record created date
    updated_at = models.DateTimeField(auto_now=True)      # record updated date

    def __str__(self):
        return f"{self.first_name} {self.last_name} - {self.email}"
    

class AadhaarKYC(models.Model):
    aadhaar_id=models.AutoField(primary_key=True)
    aadhaar_number = models.CharField(max_length=12, unique=True)  # 12-digit Aadhaar
    name_as_aadhaar = models.CharField(max_length=200)
    dob = models.DateField()
    gender = models.CharField(max_length=20, choices=[('male', 'Male'), ('female', 'Female'), ('other', 'Other')])
    guardian_name = models.CharField(max_length=200, blank=True, null=True)
    permanent_address = models.TextField()
    is_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name_as_aadhaar} ({self.aadhaar_number})"
    

class PANKYC(models.Model):
    pan_id=models.AutoField(primary_key=True)
    pan_number = models.CharField(max_length=10, unique=True)  # PAN card number (10 characters)
    name_as_pan = models.CharField(max_length=200)            # Name as per PAN
    pan_category = models.CharField(max_length=50, choices=[
        ('individual', 'Individual'),
        ('huf', 'HUF'),
        ('company', 'Company'),
        ('firm', 'Firm'),
        ('trust', 'Trust'),
        ('aop', 'AOP'),
        ('body_corp', 'Body Corporate'),
        ('other', 'Other')
    ])
    is_verified = models.BooleanField(default=False)          # Flag if PAN KYC verified
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name_as_pan} ({self.pan_number})"
    
class BankKYC(models.Model):
    bank_id=models.AutoField(primary_key=True)
    bank_name = models.CharField(max_length=200)
    account_holder_name = models.CharField(max_length=200)
    account_number = models.CharField(max_length=20, unique=True)
    reentered_account_number = models.CharField(max_length=20)
    ifsc_code = models.CharField(max_length=11)  # IFSC is 11 characters
    is_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.account_holder_name} - {self.bank_name} ({self.account_number})"

    def clean(self):
        from django.core.exceptions import ValidationError
        # Ensure account numbers match
        if self.account_number != self.reentered_account_number:
            raise ValidationError("Account number and Re-entered account number must match.")
    

# ------------------------------------------------------------------------------------------
# Social Medial Details Handle models 


class SocialMediaHandls(models.Model):
    socialmedia_id=models.AutoField(primary_key=True)
    name = models.CharField(max_length=255)
    link = models.URLField(max_length=500, blank=True, null=True)
    icon = models.ImageField(upload_to='icons/', blank=True, null=True)
    status = models.CharField(max_length=20, default='pending', choices=[ ('pending', 'Pending'),
                                                                        ('active', 'Active'),
                                                                        ('inactive', 'Inactive'),
                                                                        ])
    

    created_at = models.DateTimeField(auto_now_add=True )
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.status})"
    

    
# ------------------------------------------------------------------------------------------------
# Support detail
    
class SupportOption(models.Model):
    supportOption_id = models.AutoField(primary_key=True)
    title_name = models.CharField(max_length=200)
    category = models.CharField(max_length=20, choices=[ ('calling', 'Calling'),
                                                        ('whatsapp', 'WhatsApp'),
                                                        ('email', 'Email'),
                                                        ])

    # Field to store number or email depending on category
    contact_info = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True )
    updated_at = models.DateTimeField(auto_now=True)
    status = models.CharField(max_length=20, default='pending',choices=[ ('pending', 'Pending'),
                                                                        ('active', 'Active'),
                                                                        ('inactive', 'Inactive'),
                                                                        ])
    
    def __str__(self):
        return f"{self.title_name} ({self.category})"



# ------------------------------------------------------------------------------------------

# Trending Videos 

class TrendingVideo(models.Model):
    trendingVideo_id = models.AutoField(primary_key=True)
    title_name = models.CharField(max_length=255)
    description = models.TextField()
    video_link = models.URLField(max_length=500)
    created_at = models.DateTimeField(auto_now_add=True )
    updated_at = models.DateTimeField(auto_now=True)
    status = models.CharField(max_length=20, default='pending',choices=[ ('pending', 'Pending'),
                                                                        ('active', 'Active'),
                                                                        ('inactive', 'Inactive'),
                                                                        ])
    
    def __str__(self):
        return self.title_name
    

# -------------------------------------------------------------------------------------------------
    # Review and Feedback 

class ReviewFeedback(models.Model):
    # uid = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)
    reviewFeedback_id = models.AutoField(primary_key=True)
    title = models.CharField(max_length=255)
    name = models.CharField(max_length=150)
    image = models.ImageField(upload_to="reviews/images/", blank=True, null=True)
    video = models.FileField(upload_to="reviews/videos/", blank=True, null=True)
    details = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True ) # entry time 
    updated_at = models.DateTimeField(auto_now=True)
    status = models.CharField(max_length=20, default='pending',choices=[ ('pending', 'Pending'),
                                                                        ('active', 'Active'),
                                                                        ('inactive', 'Inactive'),
                                                                        ])

    def __str__(self):
        return f"{self.title} - {self.name}"
    
# --------------------------------------------------------------------------------------------------

# Noticiations

class Notification(models.Model):
    # uid = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)
    notification_id = models.AutoField(primary_key=True)
    title = models.CharField(max_length=255)
    description = models.TextField()
    image = models.ImageField(upload_to="notifications/images/", blank=True, null=True)
    # For future: timer/realtime notifications
    display_at = models.DateTimeField(null=True, blank=True, help_text="Optional: schedule notification")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    status = models.CharField(max_length=20, default='pending',choices=[ ('pending', 'Pending'),
                                                                        ('active', 'Active'),
                                                                        ('inactive', 'Inactive'),
                                                                        ])
    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.title}"
    
# ---------------------------------------------------------------------------------------------------

# Slider Banner 


def validate_image(image):
    file_size = image.size
    limit_kb = 5120  # 5 MB limit
    if file_size > limit_kb * 1024:
        raise ValidationError("Image size should not exceed 5 MB.")

class SliderBanner(models.Model):
    sliderbanner_id = models.AutoField(primary_key=True)
    # uid = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)
    title = models.CharField(max_length=200)
    image = models.ImageField(upload_to="sliders/", validators=[validate_image])
    description = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True )  # record created date
    updated_at = models.DateTimeField(auto_now=True)      # record updated date
    status = models.CharField(max_length=20, default='pending',choices=[ ('pending', 'Pending'),
                                                                        ('active', 'Active'),
                                                                        ('inactive', 'Inactive'),
                                                                        ])

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Slider Banner"
        verbose_name_plural = "Slider Banners"

    def __str__(self):
        return self.title

    # Optional: Auto resize image for optimization
    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        img = Image.open(self.image.path)
        if img.height > 1080 or img.width > 1920:
            output_size = (1920, 1080)
            img.thumbnail(output_size)
            img.save(self.image.path)



# ---------------------------------------------------------------------------------------------------------
# Loan Project 

YES_NO_CHOICES = [
    ('yes', 'Yes'),
    ('no', 'No'),
]

# ---------- Location Models ----------
class State(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name


class District(models.Model):
    state = models.ForeignKey(State, on_delete=models.CASCADE, related_name="districts")
    name = models.CharField(max_length=100)

    # def __str__(self):
    #     return f"{self.name} ({self.state.name})"


class City(models.Model):
    district = models.ForeignKey(District, on_delete=models.CASCADE, related_name="cities")
    name = models.CharField(max_length=100)
    is_metro = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.name} ({self.district.name})"


class Pincode(models.Model):
    state = models.ForeignKey(State, on_delete=models.CASCADE, related_name="pincodes")
    district = models.ForeignKey(District, on_delete=models.CASCADE, related_name="pincodes", null=True, blank=True)
    city = models.ForeignKey(City, on_delete=models.CASCADE, related_name="pincodes", null=True, blank=True)
    code = models.CharField(max_length=10)
    landmark = models.CharField(max_length=200, blank=True, null=True)


    def __str__(self):
        return self.code

class LoanProject(models.Model):
    loanproject_id = models.AutoField(primary_key=True)
    loan_name = models.CharField(max_length=100, default="Credgo")
    loan_category = models.CharField(max_length=50, choices=[('personal', 'Personal Loan'),
                                                             ('home', 'Home Loan'),
                                                             ('auto', 'Auto Loan'),
                                                             ('education', 'Education Loan'),
                                                             ('business', 'Business Loan'),
                                                        ])
    cibil_min_score = models.PositiveSmallIntegerField(validators=[MinValueValidator(300), MaxValueValidator(900)],default=650)
    cibil_max_score = models.IntegerField(default=900, blank=False, null=False)
    minus_1_cibil_accepted = models.CharField(max_length=3, default='no',choices=[ ('yes', 'Yes'),
                                                                                    ('no', 'No'),
                                                                                ])
    loan_amount_min = models.DecimalField(max_digits=12, decimal_places=2)
    loan_amount_max = models.DecimalField(max_digits=12, decimal_places=2)
    # location = models.JSONField(blank=True,help_text="List of eligible locations", default=list)
    # Location fields (relations with above models)
    state = models.ForeignKey(State, on_delete=models.SET_NULL, null=True, blank=True)
    district = models.ForeignKey(District, on_delete=models.SET_NULL, null=True, blank=True)
    city = models.ForeignKey(City, on_delete=models.SET_NULL, null=True, blank=True)
    pincode = models.ForeignKey(Pincode, on_delete=models.SET_NULL, null=True, blank=True)

    age_min = models.PositiveSmallIntegerField(validators=[MinValueValidator(18), MaxValueValidator(100)])
    age_max = models.PositiveSmallIntegerField(validators=[MinValueValidator(18), MaxValueValidator(100)])
    employment_type = models.CharField(max_length=20, choices=[ ('salaried', 'Salaried'),
                                                                ('self_employed', 'Self Employed'),
                                                                ('unemployed', 'Unemployed'),
                                                            ])
    salary_min = models.DecimalField(max_digits=10, decimal_places=2)
    # salary_max = models.DecimalField(max_digits=10, decimal_places=2)
    interest_rate = models.DecimalField(max_digits=5, decimal_places=2, help_text="Annual interest rate in %")
    tenure_options = models.JSONField(blank=True,help_text="List of tenure options in months", default=list)
    special_offers = models.TextField(blank=True, null=True, default="You will get the subsidy of this ammount of loan ")
    lender_name = models.CharField(max_length=100)
    lender_about = models.TextField(blank=True, null=True)
    documents_required = models.JSONField(blank=True,help_text="List of required documents", default=list)
    image = models.ImageField(upload_to="loan_images/", blank=True, null=True)
    landing_link = models.CharField(max_length=200, blank=True, null=True, help_text="URL for landing page")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


    class Meta:
        verbose_name = "Loan"
        verbose_name_plural = "Loans"
        ordering = ['loan_name']

    def __str__(self):
        return self.loan_name
    
    @property
    def landing_page_url(self):
        return reverse("loanProject_landing",args=[self.pk])
    

class LoanLeadData(models.Model):
    leads_id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=100)
    number = models.CharField(max_length=15)
    city = models.CharField(max_length=50, blank=True, null=True)  
    loan = models.ForeignKey(LoanProject, on_delete=models.CASCADE, related_name="leads", null=True, blank=True)

    
    def __str__(self):
         return f"{self.name} ({self.loan.loan_name})"

    

# Leads Data 

class LeadsData(models.Model):
    # serial_no = models.IntegerField(null=True, blank=True)
    leads_id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=100 )
    number = models.CharField(max_length=15)
    source=models.CharField(max_length=256, blank=True)
    assigned_to = models.ForeignKey(
        Tellecalers, 
        on_delete=models.SET_NULL, 
        null=True, blank=True, 
        related_name='leads'
        )
    
    tag= models.CharField(max_length=50)

    response = models.CharField(
        max_length=100,
        choices=[
            ("interested", "Interested"),
            ("not_interested", "Not Interested"),
            ("not_pickup", "Not Pickup"),
            ("switch_off","Switch Off"),
            ("not_reacable", "Not Reachable"),
            ("wrong_number","Wrong Number"),
            ("call_back_request","Call Back Request")
        ],
        null=True,
        blank=True
    )
    reminder = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)


    def assign_next_lead_to_tellecaller(tellecaller):
        if not tellecaller:
            return
        
        next_lead =LeadsData.objects.filter(
            assigned_to_isnull = True,
            response_isnull = True,
        ).order_by('created_at').first()

        if next_lead:
            next_lead.assigned_to = tellecaller
            next_lead.save()
    

class User(models.Model):
    user_id=models.AutoField(primary_key=True)
    first_name=models.CharField(max_length=100)
    last_name=models.CharField(max_length=100)
    number=models.CharField(max_length=15,unique=True)
    email = models.EmailField(unique=True)
    pancard_number=models.CharField(max_length=10)
    flat_Door_number=models.CharField(max_length=256)
    pincode=models.PositiveIntegerField(blank=False)
    area=models.CharField(max_length=256,blank=True)
    landmark=models.CharField(max_length=255, blank=True)
    employment=models.CharField(max_length=100,choices=[('salaried', 'Salaried'),
                                                        ('self_employed', 'Self Employed'),
                                                        ('business', 'Business'),
                                                        ('housewife/student','HouseWife/Student')])

