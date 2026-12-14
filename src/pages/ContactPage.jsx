import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { Phone, Mail, MapPin, Send, Crown, Clock, ShieldCheck, CheckCircle } from 'lucide-react';
import { OWNER_INFO } from '../data/products';

export default function ContactPage() {
  const { showToast } = useShop();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    showToast("Message Sent", "Thank you for reaching out to Crown & Co. Our concierge will contact you shortly.", "success");
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-12 text-left">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      <div className="bg-[#121212] text-white p-8 sm:p-12 rounded-3xl relative overflow-hidden text-center space-y-3 border border-[#D4AF37]/30 shadow-xl">
        <div className="w-12 h-12 rounded-full bg-[#D4AF37] text-[#121212] flex items-center justify-center mx-auto shadow-md">
          <Crown className="w-6 h-6" />
        </div>
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#D4AF37] block">
          PERSONAL CONCIERGE & INQUIRIES
        </span>
        <h1 className="font-serif-luxury text-3xl sm:text-5xl font-extrabold text-white">
          GET IN TOUCH
        </h1>
        <p className="font-serif-luxury text-sm text-slate-300 italic max-w-xl mx-auto font-light">
          "Our dedicated horology team is at your service."
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#B8860B]">
                FOUNDER & EXECUTIVE
              </span>
              <h2 className="font-serif-luxury text-2xl font-bold text-slate-900 mt-0.5">
                {OWNER_INFO.name}
              </h2>
              <p className="text-xs text-slate-500 font-light">{OWNER_INFO.role}</p>
            </div>

            <div className="space-y-4 text-xs text-slate-700">
              <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[#FAF9F6] border border-slate-200/60">
                <div className="w-9 h-9 rounded-lg bg-slate-900 text-[#D4AF37] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase">Direct Phone</span>
                  <a href={`tel:${OWNER_INFO.phone}`} className="font-serif-luxury text-sm font-bold text-slate-900 hover:text-[#B8860B]">
                    {OWNER_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[#FAF9F6] border border-slate-200/60">
                <div className="w-9 h-9 rounded-lg bg-slate-900 text-[#D4AF37] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase">Official Email</span>
                  <a href={`mailto:${OWNER_INFO.email}`} className="font-serif-luxury text-sm font-bold text-slate-900 hover:text-[#B8860B]">
                    {OWNER_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3 rounded-xl bg-[#FAF9F6] border border-slate-200/60">
                <div className="w-9 h-9 rounded-lg bg-slate-900 text-[#D4AF37] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-semibold uppercase">Atelier Address</span>
                  <p className="font-medium text-slate-800 text-xs leading-relaxed">
                    {OWNER_INFO.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center gap-3 text-[11px] text-slate-500 font-light">
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              <span>Response time: Within 2 to 4 business hours</span>
            </div>
          </div>

          <div className="bg-[#121212] text-white p-6 rounded-3xl border border-[#D4AF37]/30 space-y-3">
            <ShieldCheck className="w-8 h-8 text-[#D4AF37]" />
            <h3 className="font-serif-luxury font-bold text-lg text-white">Private Appointments</h3>
            <p className="text-xs text-slate-300 font-light leading-relaxed">
              Inquire for bespoke watch customization, corporate gift orders, or private viewing appointments with {OWNER_INFO.name}.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#B8860B] uppercase">
                SEND AN INQUIRY
              </span>
              <h2 className="font-serif-luxury text-2xl font-bold text-slate-900 mt-1">
                How May We Assist You?
              </h2>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4 bg-emerald-50/60 p-8 rounded-2xl border border-emerald-200">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-serif-luxury text-xl font-bold text-slate-900">Message Delivered</h3>
                <p className="text-xs text-slate-600 font-light max-w-sm mx-auto">
                  Thank you, <strong className="text-slate-900">{form.name}</strong>. Your inquiry has been routed to Crown & Co. management.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-[#B8860B] uppercase tracking-wider hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Phone Number (Optional)</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Your Message or Question *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about the watch model you're interested in or any specific questions..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#121212] hover:bg-[#B8860B] text-[#D4AF37] hover:text-black font-extrabold text-xs uppercase tracking-widest py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
