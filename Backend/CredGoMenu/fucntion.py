
from .models import Tellecalers, LeadsData

def resequence_serials():
    from .models import LeadsData
    for i, lead in enumerate(LeadsData.objects.all().order_by("leads_id"), start=1):
        lead.serial_no = i
        lead.save()
        # print(f"Assigned serial_no={i} to leads_id={lead.leads_id}")

def assign_leads():
    from .models import LeadsData, Tellecalers

    tellecalers = list(Tellecalers.objects.all())
    leads = list(LeadsData.objects.filter(assigned_to__isnull=True).order_by("leads_id"))

    if not tellecalers:
        print("No tellecalers available")
        return

    chunk_size = 30  # har tellecaler ko 30 leads mile

    for idx, tellecaler in enumerate(tellecalers):
        start = idx * chunk_size
        end = start + chunk_size
        for lead in leads[start:end]:
            lead.assigned_to = tellecaler
            lead.save()
            print(f"Lead {lead.name} assigned to {tellecaler.first_name}")

def update_response(lead_id, response_value):
    from .models import LeadsData
    lead = LeadsData.objects.get(leads_id=lead_id)
    lead.response = response_value
    lead.save()
    print(f"Response updated for {lead.name}: {response_value}")


def get_next_lead_for_tellecaler(tellecaler_id):
    from .models import LeadsData
    return LeadsData.objects.filter(
        assigned_to_id=tellecaler_id,
        response__isnull=True
    ).order_by("leads_id").first()
