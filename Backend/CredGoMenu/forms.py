from django import forms
from .models import LoanLeadData

class LeadForm(forms.ModelForm):
    class Meta:
        model = LoanLeadData
        fields = ['name', 'number', 'city']
