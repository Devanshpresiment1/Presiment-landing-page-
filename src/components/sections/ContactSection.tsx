import React, { useState } from 'react';
import { Send, MapPin, Mail, Phone, Clock, MessageCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { FadeInView } from '../animations/FadeInView';
import { siteConfig } from '../../config/site';
import { getWhatsAppLink } from '../../utils/whatsapp';
import { submitInquiryToSupabase } from '../../lib/supabase';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbycmz1O8tviE2wAvzd9D1Ei-w_t8iZL7N_RFBerUMXSXvgzroqHf6DDnLyzOhiSoWNy/exec';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    storeName: '',
    city: '',
    category: 'Coat Suits & Tuxedos',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    // Format explicit Indian Standard Time (IST - Asia/Kolkata)
    const nowIST = new Date();
    const formattedIST = nowIST.toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'medium'
    });

    const payload = {
      timestamp: formattedIST,
      submittedAt: formattedIST,
      name: formData.name,
      phone: formData.phone,
      storeName: formData.storeName,
      city: formData.city,
      category: formData.category,
      message: formData.message,
      sourcePage: window.location.href,
      utmSource: new URLSearchParams(window.location.search).get("utm_source") || "",
      utmMedium: new URLSearchParams(window.location.search).get("utm_medium") || "",
      utmCampaign: new URLSearchParams(window.location.search).get("utm_campaign") || ""
    };

    // 1. Fire Google Sheets Web App Lead Capture (URL Encoded with IST Timestamp)
    const formDataPayload = new URLSearchParams();
    formDataPayload.append('timestamp', formattedIST);
    formDataPayload.append('submittedAt', formattedIST);
    formDataPayload.append('name', formData.name);
    formDataPayload.append('phone', formData.phone);
    formDataPayload.append('storeName', formData.storeName || '');
    formDataPayload.append('city', formData.city);
    formDataPayload.append('category', formData.category);
    formDataPayload.append('message', formData.message || '');
    formDataPayload.append('sourcePage', window.location.href);
    formDataPayload.append('utmSource', new URLSearchParams(window.location.search).get("utm_source") || "");
    formDataPayload.append('utmMedium', new URLSearchParams(window.location.search).get("utm_medium") || "");
    formDataPayload.append('utmCampaign', new URLSearchParams(window.location.search).get("utm_campaign") || "");

    fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formDataPayload.toString(),
    }).catch(err => console.error('Google Sheets lead error:', err));

    // 2. Fire Google Sheets Web App Lead Capture (JSON with IST Timestamp)
    fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain',
      },
      body: JSON.stringify(payload),
    }).catch(err => console.error('Google Sheets JSON lead error:', err));

    // 3. Fire Supabase Database Save
    submitInquiryToSupabase({
      name: formData.name,
      phone: formData.phone,
      city: formData.city,
      business_type: formData.storeName || 'Commercial Retailer',
      category: formData.category,
      notes: formData.message || 'B2B Inquiry from Landing Page',
    }).catch(err => console.error('Supabase lead error:', err));

    // 4. Format WhatsApp message
    const formattedMessage = `Hi PRESIMENT Team,\n\nI would like to place a B2B commercial inquiry.\n\n*Details:*\n- Name: ${formData.name}\n- Phone: ${formData.phone}\n- Store/Business Name: ${formData.storeName || 'N/A'}\n- City/State: ${formData.city}\n- Product Interest: ${formData.category}\n- Message: ${formData.message || 'Please send catalogue and wholesale price list.'}`;
    
    // 5. Instantly open WhatsApp & show success feedback banner
    window.open(getWhatsAppLink(formattedMessage), '_blank');
    setIsSubmitting(false);
    setSubmitSuccess(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="relative py-12 md:py-16 px-4 sm:px-6 md:px-12 bg-transparent text-[#1A181C] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <SectionHeader
          label="B2B Commercial Inquiry"
          segments={[
            { text: 'Start your wholesale' },
            { text: 'partnership with PRESIMENT.', isSerifItalic: true },
          ]}
          description="Fill out the B2B inquiry form below or connect directly via WhatsApp to discuss bulk orders, custom catalogue requests, and regional dispatch timelines."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Column */}
          <FadeInView delay={0.1} className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-10 border border-black/15 shadow-xl bg-white/95 space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-[#1A181C] tracking-tight">
                  Submit B2B Inquiry Form
                </h3>
                <p className="text-xs sm:text-sm text-[#38343C] font-normal">
                  Our commercial team will review your requirement and respond immediately.
                </p>
              </div>

              {submitSuccess && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2.5 animate-fade-in">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Thank you for contacting PRESIMENT! Your inquiry has been received. Our commercial desk is connecting with you on WhatsApp.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#8C733E] font-bold">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rajesh Kumar"
                      className="w-full bg-white border border-black/15 rounded-xl px-4 py-3 text-sm text-[#1A181C] placeholder-gray-400 focus:outline-none focus:border-[#8C733E] transition-colors shadow-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#8C733E] font-bold">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full bg-white border border-black/15 rounded-xl px-4 py-3 text-sm text-[#1A181C] placeholder-gray-400 focus:outline-none focus:border-[#8C733E] transition-colors shadow-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#8C733E] font-bold">
                      Store / Firm Name
                    </label>
                    <input
                      type="text"
                      name="storeName"
                      value={formData.storeName}
                      onChange={handleChange}
                      placeholder="e.g. Royal Men's Wear MBO"
                      className="w-full bg-white border border-black/15 rounded-xl px-4 py-3 text-sm text-[#1A181C] placeholder-gray-400 focus:outline-none focus:border-[#8C733E] transition-colors shadow-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#8C733E] font-bold">
                      City & State *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Jaipur, Rajasthan"
                      className="w-full bg-white border border-black/15 rounded-xl px-4 py-3 text-sm text-[#1A181C] placeholder-gray-400 focus:outline-none focus:border-[#8C733E] transition-colors shadow-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-[#8C733E] font-bold">
                    Primary Category of Interest
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full bg-white border border-black/15 rounded-xl px-4 py-3 text-sm text-[#1A181C] focus:outline-none focus:border-[#8C733E] transition-colors shadow-xs"
                  >
                    <option value="Coat Suits & Tuxedos">Coat Suits & Tuxedos (2-Pc, 3-Pc, 5-Pc)</option>
                    <option value="Blazers & Overcoats">Blazers & Overcoats (DB, Pinstripe, Mufflered)</option>
                    <option value="Modi Jackets & Waistcoats">Modi Jackets & Waistcoats (Crest, 4-Pocket)</option>
                    <option value="Sherwanis & Indo-Western">Sherwanis & Indo-Western (Hand-Work, Shrugs)</option>
                    <option value="All Wholesale Categories">All Wholesale Categories (Complete Stock)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-[#8C733E] font-bold">
                    Message / Quantity Requirement
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your required quantities, sizing ratios, or custom branding requirements..."
                    className="w-full bg-white border border-black/15 rounded-xl px-4 py-3 text-sm text-[#1A181C] placeholder-gray-400 focus:outline-none focus:border-[#8C733E] transition-colors shadow-xs resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-[#1A181C] hover:bg-black disabled:bg-gray-700 text-white py-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all shadow-lg active:scale-95 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#C4A759]" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#C4A759]" />
                      <span>Submit Inquiry & Connect WhatsApp</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </FadeInView>

          {/* Contact Details Column */}
          <FadeInView delay={0.2} className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-black/15 shadow-xl bg-white/95 space-y-6">
              <h3 className="text-xl font-bold text-[#1A181C] tracking-tight border-b border-black/10 pb-4">
                Direct Commercial Contact
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-black/15 flex items-center justify-center shrink-0 shadow-xs">
                    <MapPin className="w-5 h-5 text-[#8C733E]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#8C733E] font-bold">Factory & Showroom Address</h4>
                    <p className="text-sm text-[#1A181C] font-semibold mt-0.5">{siteConfig.address.fullAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-black/15 flex items-center justify-center shrink-0 shadow-xs">
                    <Phone className="w-5 h-5 text-[#8C733E]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#8C733E] font-bold">Direct Desk</h4>
                    <p className="text-sm text-[#1A181C] font-semibold mt-0.5">Call Us Button Available on Header & Hero</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-black/15 flex items-center justify-center shrink-0 shadow-xs">
                    <Mail className="w-5 h-5 text-[#8C733E]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#8C733E] font-bold">Official Email</h4>
                    <p className="text-sm text-[#1A181C] font-semibold mt-0.5">{siteConfig.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-black/15 flex items-center justify-center shrink-0 shadow-xs">
                    <Clock className="w-5 h-5 text-[#8C733E]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#8C733E] font-bold">Business Hours</h4>
                    <p className="text-sm text-[#1A181C] font-semibold mt-0.5">Mon - Sat: 10:30 AM - 8:30 PM</p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="pt-4 border-t border-black/10">
                <a
                  href={getWhatsAppLink(siteConfig.defaultMessages.generalInquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] text-black py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#22c35e] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Instant WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
};
