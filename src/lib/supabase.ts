const SUPABASE_URL = 'https://ryzvkedeegtxkbmtftzw.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ5enZrZWRlZWd0eGtibXRmdHp3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU2Njc5ODIsImV4cCI6MjEwMTI0Mzk4Mn0.AG3Ha7Efh_diRbwjEeQCpraR_C4bkWz-zWTls8vFLng';

export interface InquiryData {
  name: string;
  phone: string;
  city?: string;
  business_type?: string;
  category?: string;
  estimated_quantity?: string;
  notes?: string;
}

export async function submitInquiryToSupabase(data: InquiryData): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/inquiries`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        name: data.name,
        phone: data.phone,
        city: data.city || null,
        business_type: data.business_type || null,
        category: data.category || null,
        estimated_quantity: data.estimated_quantity || null,
        notes: data.notes || null,
        status: 'new'
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Supabase Inquiry Error:', errText);
      return { success: false, error: errText };
    }

    return { success: true };
  } catch (err: any) {
    console.error('Supabase Submission Exception:', err);
    return { success: false, error: err.message };
  }
}
