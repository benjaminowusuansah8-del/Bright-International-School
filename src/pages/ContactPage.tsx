import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  ExternalLink,
  CheckCircle2,
  Settings2,
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { PageBanner } from '../components/PageBanner';
import { ContactMessage } from '../types';

export function ContactPage() {
  const { content, addMessage, setStaffEditorOpen } = useSchool();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<ContactMessage | null>(null);

  const whatsappDigits = content.contact.whatsappNumber.replace(/\D/g, '');
  const hasWhatsapp = whatsappDigits.length >= 9;
  const whatsappUrl = hasWhatsapp
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        'Hello Bright International School, I have an enquiry.'
      )}`
    : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const record = addMessage({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject,
      message: message.trim(),
    });
    setReceipt(record);
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  const inputCls =
    'w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#C69214]/40';

  return (
    <div className="animate-fade-rise">
      <PageBanner
        kicker="Contact Us"
        title="Get in touch with Bright International School."
        description="Located in Kwadaso Agric Nzema, Kumasi, Ghana. Reach the school office directly by phone, email, WhatsApp, or the enquiry form below."
        breadcrumb={[{ label: 'Home', route: 'home' }, { label: 'Contact Us' }]}
      />

      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#0B1F3A]">School Office</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Contact Bright International School directly using the details below. School staff
                can update contact details, office hours, or landmark notes anytime via the Staff
                Content Editor.
              </p>
            </div>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
              <div className="py-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#8C6508] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#0B1F3A]">Address</p>
                  <p className="text-slate-700 mt-0.5">
                    {content.contact.addressLine}, {content.contact.cityRegion}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{content.contact.landmarkNote}</p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#8C6508] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#0B1F3A]">Phone</p>
                  <p className="text-slate-700 mt-0.5">
                    <a
                      href={`tel:${content.contact.phoneDisplay.replace(/[^\d+]/g, '')}`}
                      className="hover:text-[#8C6508] underline-offset-4 hover:underline transition-colors"
                    >
                      {content.contact.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#8C6508] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#0B1F3A]">Email</p>
                  <p className="text-slate-700 mt-0.5 break-all">
                    <a
                      href={`mailto:${content.contact.emailDisplay}`}
                      className="hover:text-[#8C6508] underline-offset-4 hover:underline transition-colors"
                    >
                      {content.contact.emailDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#8C6508] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#0B1F3A]">Office Hours</p>
                  <p className="text-slate-700 mt-0.5">{content.contact.officeHours}</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Button Slot */}
            <div className="p-5 rounded-md bg-[#F8F9FC] border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1F3A]">
                <MessageSquare className="w-4 h-4 text-[#8C6508]" />
                WhatsApp Enquiry
              </div>
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E52] rounded-md transition-colors"
                >
                  Message Us on WhatsApp
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <div className="space-y-2.5">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    The direct WhatsApp button is held inactive until Bright International School
                    supplies its official WhatsApp number.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStaffEditorOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#8C6508] cursor-pointer"
                  >
                    <Settings2 className="w-3.5 h-3.5" />
                    Add Official Number in Staff Editor
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F8F9FC] border border-slate-200 rounded-md p-6 sm:p-8 lg:p-10">
              {receipt ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#8C6508] shrink-0 mt-0.5" />
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                        Message Recorded
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Thank you, {receipt.fullName}. Reference:{' '}
                        <strong className="tabular-nums">{receipt.id}</strong>.
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Note: This preview saves messages in your browser only. Connect a server-side
                    email service before launch so messages are delivered directly to the school
                    inbox.
                  </p>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E52] rounded-md transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
                      Send a Message
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Have a general question about programmes, calendar dates, or visiting the
                      school?
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="p-3 rounded-md bg-red-50 border border-red-200 text-sm text-red-800"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cnt-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="cnt-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="cnt-phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                        Phone Number (Optional)
                      </label>
                      <input
                        id="cnt-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cnt-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="cnt-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="cnt-subject" className="block text-sm font-medium text-slate-800 mb-1.5">
                        Topic
                      </label>
                      <select
                        id="cnt-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className={inputCls}
                      >
                        <option>General Enquiry</option>
                        <option>Admissions & Visits</option>
                        <option>Academic Programmes</option>
                        <option>Future Learning & Clubs</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cnt-msg" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="cnt-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={inputCls}
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-7 py-3 text-sm font-semibold text-[#0B1F3A] bg-[#DFB03A] hover:bg-[#C69214] hover:text-white rounded-md transition-colors cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Area for Kwadaso Agric Nzema */}
      <section className="bg-[#F8F9FC] py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#8C6508] tracking-wide mb-1.5">
                Campus Area Map
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
                Kwadaso Agric Nzema, Kumasi
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                General area view of Kwadaso Agric Nzema in Kumasi. Replace with the exact campus
                pin and GhanaPostGPS address once supplied by the school.
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Kwadaso+Agric+Nzema+Kumasi+Ghana"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#8C6508] whitespace-nowrap shrink-0"
            >
              Open in Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="w-full h-[380px] rounded-md overflow-hidden border border-slate-200 bg-slate-100">
            <iframe
              title="Map showing Kwadaso Agric Nzema area in Kumasi, Ghana"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-1.695%2C6.665%2C-1.630%2C6.715&layer=mapnik"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Map data © OpenStreetMap contributors. Area preview only — not an exact gate pin.
          </p>
        </div>
      </section>
    </div>
  );
}
