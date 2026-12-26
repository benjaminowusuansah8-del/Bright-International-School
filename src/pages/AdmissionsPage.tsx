import { useState } from 'react';
import { CheckCircle2, ShieldCheck, Calendar, FileText, Info } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { PageBanner } from '../components/PageBanner';
import { AdmissionEnquiry, VisitEnquiry } from '../types';

const CLASS_OPTIONS = [
  'Nursery 1',
  'Nursery 2',
  'Kindergarten 1 (KG 1)',
  'Kindergarten 2 (KG 2)',
  'Primary 1 (BPS 1)',
  'Primary 2 (BPS 2)',
  'Primary 3 (BPS 3)',
  'Primary 4 (BPS 4)',
  'Primary 5 (BPS 5)',
  'Primary 6 (BPS 6)',
  'JHS 1',
  'JHS 2',
  'JHS 3',
];

const YEAR_OPTIONS = ['2026 / 2027', '2027 / 2028', '2028 / 2029'];

export function AdmissionsPage() {
  const { addAdmission, addVisit } = useSchool();
  const [activeForm, setActiveForm] = useState<'admission' | 'visit'>('admission');

  // Admissions Enquiry Form State
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [childName, setChildName] = useState('');
  const [intendedClass, setIntendedClass] = useState('Nursery 1');
  const [preferredAcademicYear, setPreferredAcademicYear] = useState('2027 / 2028');
  const [admNotes, setAdmNotes] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);
  const [admError, setAdmError] = useState('');
  const [admReceipt, setAdmReceipt] = useState<AdmissionEnquiry | null>(null);

  // Visit Booking Form State
  const [vName, setVName] = useState('');
  const [vPhone, setVPhone] = useState('');
  const [vEmail, setVEmail] = useState('');
  const [vDate, setVDate] = useState('');
  const [vTime, setVTime] = useState('Morning (9:00 AM – 11:30 AM)');
  const [vLevel, setVLevel] = useState('Nursery');
  const [vNotes, setVNotes] = useState('');
  const [vError, setVError] = useState('');
  const [vReceipt, setVReceipt] = useState<VisitEnquiry | null>(null);

  const handleAdmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName.trim() || !phone.trim() || !email.trim() || !childName.trim()) {
      setAdmError('Please complete all required parent and child details.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setAdmError('Please enter a valid email address.');
      return;
    }
    if (!consentGiven) {
      setAdmError('Please confirm that you have read and agreed to the privacy notice.');
      return;
    }
    setAdmError('');
    const record = addAdmission({
      parentName: parentName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      childName: childName.trim(),
      intendedClass,
      preferredAcademicYear,
      notes: admNotes.trim(),
      consentGiven,
    });
    setAdmReceipt(record);
    setParentName('');
    setPhone('');
    setEmail('');
    setChildName('');
    setAdmNotes('');
    setConsentGiven(false);
  };

  const handleVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vName.trim() || !vPhone.trim() || !vEmail.trim() || !vDate) {
      setVError('Please fill in your name, phone, email, and preferred visit date.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vEmail.trim())) {
      setVError('Please enter a valid email address.');
      return;
    }
    setVError('');
    const record = addVisit({
      parentName: vName.trim(),
      phone: vPhone.trim(),
      email: vEmail.trim(),
      preferredDate: vDate,
      preferredTime: vTime,
      levelOfInterest: vLevel,
      notes: vNotes.trim(),
    });
    setVReceipt(record);
    setVName('');
    setVPhone('');
    setVEmail('');
    setVDate('');
    setVNotes('');
  };

  const inputCls =
    'w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#C69214]/40';

  return (
    <div className="animate-fade-rise">
      <PageBanner
        kicker="Admissions"
        title="Begin your child’s journey with us."
        description="Submit an online admissions enquiry or request a campus visit for Nursery, Primary, or Junior High School at Bright International School, Kumasi."
        breadcrumb={[{ label: 'Home', route: 'home' }, { label: 'Admissions' }]}
      />

      <section className="bg-[#F8F9FC] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Form Area */}
          <div className="lg:col-span-8">
            {/* Form Switcher */}
            <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-md w-fit mb-6">
              <button
                type="button"
                onClick={() => setActiveForm('admission')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-sm transition-colors cursor-pointer ${
                  activeForm === 'admission'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                <FileText className="w-4 h-4" />
                Admissions Enquiry
              </button>
              <button
                type="button"
                onClick={() => setActiveForm('visit')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-sm transition-colors cursor-pointer ${
                  activeForm === 'visit'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                <Calendar className="w-4 h-4" />
                Book a Campus Visit
              </button>
            </div>

            {activeForm === 'admission' ? (
              <div className="bg-white border border-slate-200 rounded-md p-6 sm:p-8 lg:p-10">
                {admReceipt ? (
                  <div className="space-y-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#8C6508] shrink-0 mt-0.5" />
                      <div>
                        <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                          Admissions Enquiry Recorded
                        </h2>
                        <p className="text-sm text-slate-600 mt-1">
                          Thank you, {admReceipt.parentName}. Your reference number is{' '}
                          <span className="font-semibold text-[#0B1F3A] tabular-nums">
                            {admReceipt.id}
                          </span>
                          .
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#F8F9FC] border border-slate-200 rounded-md p-5 text-sm text-slate-700 space-y-2">
                      <p>
                        <strong>Child’s Name:</strong> {admReceipt.childName}
                      </p>
                      <p>
                        <strong>Intended Class:</strong> {admReceipt.intendedClass}
                      </p>
                      <p>
                        <strong>Preferred Academic Year:</strong> {admReceipt.preferredAcademicYear}
                      </p>
                      <p>
                        <strong>Contact:</strong> {admReceipt.phone} · {admReceipt.email}
                      </p>
                    </div>

                    <div className="flex items-start gap-2.5 text-xs text-slate-600 bg-[#FBF4DE]/60 border border-[#C69214]/30 rounded-md p-4">
                      <Info className="w-4 h-4 text-[#8C6508] shrink-0 mt-0.5" />
                      <p className="leading-relaxed">
                        <strong>Integration note:</strong> This website preview stores enquiries
                        locally in your browser (viewable in the Staff Content Editor). Before
                        public launch, connect an email or database service so admissions officers
                        receive new submissions automatically.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setAdmReceipt(null)}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E52] rounded-md transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleAdmissionSubmit} noValidate className="space-y-6">
                    <div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
                        Online Admissions Enquiry
                      </h2>
                      <p className="text-sm text-slate-600 mt-1.5">
                        Fields marked with * are required. Official fees, entry requirements, and
                        placement steps will be shared by the school office upon review.
                      </p>
                    </div>

                    {admError && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-md bg-red-50 border border-red-200 text-sm text-red-800"
                      >
                        {admError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="adm-parent" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Parent or Guardian Name *
                        </label>
                        <input
                          id="adm-parent"
                          type="text"
                          required
                          value={parentName}
                          onChange={(e) => setParentName(e.target.value)}
                          placeholder="Full name"
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label htmlFor="adm-phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          id="adm-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +233 XX XXX XXXX"
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label htmlFor="adm-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          id="adm-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="parent@example.com"
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label htmlFor="adm-child" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Child’s Full Name *
                        </label>
                        <input
                          id="adm-child"
                          type="text"
                          required
                          value={childName}
                          onChange={(e) => setChildName(e.target.value)}
                          placeholder="Child's name"
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label htmlFor="adm-class" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Intended Class *
                        </label>
                        <select
                          id="adm-class"
                          value={intendedClass}
                          onChange={(e) => setIntendedClass(e.target.value)}
                          className={inputCls}
                        >
                          {CLASS_OPTIONS.map((cls) => (
                            <option key={cls} value={cls}>
                              {cls}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="adm-year" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Preferred Academic Year *
                        </label>
                        <select
                          id="adm-year"
                          value={preferredAcademicYear}
                          onChange={(e) => setPreferredAcademicYear(e.target.value)}
                          className={inputCls}
                        >
                          {YEAR_OPTIONS.map((yr) => (
                            <option key={yr} value={yr}>
                              {yr}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="adm-notes" className="block text-sm font-medium text-slate-800 mb-1.5">
                        Additional Questions or Notes (Optional)
                      </label>
                      <textarea
                        id="adm-notes"
                        rows={3}
                        value={admNotes}
                        onChange={(e) => setAdmNotes(e.target.value)}
                        placeholder="Share any questions regarding school hours, transport, or transfer timing."
                        className={inputCls}
                      />
                    </div>

                    <div className="p-4 rounded-md bg-[#F8F9FC] border border-slate-200">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={consentGiven}
                          onChange={(e) => setConsentGiven(e.target.checked)}
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0B1F3A] focus:ring-[#C69214]"
                        />
                        <span className="text-xs text-slate-600 leading-relaxed">
                          I agree to the Privacy Notice below. Information submitted here is used
                          solely to respond to this admissions enquiry and will never be displayed
                          publicly on the website.
                        </span>
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-7 py-3 text-sm font-semibold text-[#0B1F3A] bg-[#DFB03A] hover:bg-[#C69214] hover:text-white rounded-md transition-colors cursor-pointer"
                    >
                      Submit Admissions Enquiry
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-md p-6 sm:p-8 lg:p-10">
                {vReceipt ? (
                  <div className="space-y-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#8C6508] shrink-0 mt-0.5" />
                      <div>
                        <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
                          Campus Visit Request Recorded
                        </h2>
                        <p className="text-sm text-slate-600 mt-1">
                          Thank you, {vReceipt.parentName}. Your request reference is{' '}
                          <span className="font-semibold text-[#0B1F3A] tabular-nums">
                            {vReceipt.id}
                          </span>
                          .
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#F8F9FC] border border-slate-200 rounded-md p-5 text-sm text-slate-700 space-y-2">
                      <p>
                        <strong>Preferred Date:</strong> {vReceipt.preferredDate}
                      </p>
                      <p>
                        <strong>Preferred Time:</strong> {vReceipt.preferredTime}
                      </p>
                      <p>
                        <strong>Section of Interest:</strong> {vReceipt.levelOfInterest}
                      </p>
                      <p className="text-xs text-slate-500 pt-2">
                        A visit is confirmed only after the school office contacts you directly.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setVReceipt(null)}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E52] rounded-md transition-colors cursor-pointer"
                    >
                      Request Another Visit
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleVisitSubmit} noValidate className="space-y-6">
                    <div>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
                        Book a Campus Visit
                      </h2>
                      <p className="text-sm text-slate-600 mt-1.5">
                        Request a convenient date to tour Bright International School in Kwadaso
                        Agric Nzema. Dates remain provisional until confirmed by the school office.
                      </p>
                    </div>

                    {vError && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-md bg-red-50 border border-red-200 text-sm text-red-800"
                      >
                        {vError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="vis-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Parent or Guardian Name *
                        </label>
                        <input
                          id="vis-name"
                          type="text"
                          required
                          value={vName}
                          onChange={(e) => setVName(e.target.value)}
                          placeholder="Full name"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label htmlFor="vis-phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          id="vis-phone"
                          type="tel"
                          required
                          value={vPhone}
                          onChange={(e) => setVPhone(e.target.value)}
                          placeholder="e.g. +233 XX XXX XXXX"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label htmlFor="vis-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          id="vis-email"
                          type="email"
                          required
                          value={vEmail}
                          onChange={(e) => setVEmail(e.target.value)}
                          placeholder="parent@example.com"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label htmlFor="vis-level" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Level of Interest
                        </label>
                        <select
                          id="vis-level"
                          value={vLevel}
                          onChange={(e) => setVLevel(e.target.value)}
                          className={inputCls}
                        >
                          <option value="Nursery">Nursery</option>
                          <option value="Primary">Primary</option>
                          <option value="Junior High School (JHS)">Junior High School (JHS)</option>
                          <option value="Multiple Levels">Multiple Levels</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="vis-date" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Preferred Date *
                        </label>
                        <input
                          id="vis-date"
                          type="date"
                          required
                          value={vDate}
                          onChange={(e) => setVDate(e.target.value)}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label htmlFor="vis-time" className="block text-sm font-medium text-slate-800 mb-1.5">
                          Preferred Time Window
                        </label>
                        <select
                          id="vis-time"
                          value={vTime}
                          onChange={(e) => setVTime(e.target.value)}
                          className={inputCls}
                        >
                          <option>Morning (9:00 AM – 11:30 AM)</option>
                          <option>Midday (11:30 AM – 1:30 PM)</option>
                          <option>Afternoon (1:30 PM – 3:00 PM)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="vis-notes" className="block text-sm font-medium text-slate-800 mb-1.5">
                        Notes (Optional)
                      </label>
                      <textarea
                        id="vis-notes"
                        rows={3}
                        value={vNotes}
                        onChange={(e) => setVNotes(e.target.value)}
                        placeholder="Anything you would like to discuss during the visit."
                        className={inputCls}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-7 py-3 text-sm font-semibold text-[#0B1F3A] bg-[#DFB03A] hover:bg-[#C69214] hover:text-white rounded-md transition-colors cursor-pointer"
                    >
                      Request Campus Visit
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Right: Guidance & Privacy Notice */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-md p-6">
              <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-4">
                How Admissions Works
              </h3>
              <ol className="space-y-4 text-sm text-slate-600">
                <li className="flex gap-3">
                  <span className="font-semibold text-[#8C6508] tabular-nums shrink-0">01.</span>
                  <span>Submit your online enquiry or visit request with intended class details.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#8C6508] tabular-nums shrink-0">02.</span>
                  <span>Our admissions desk contacts you to confirm official requirements and visiting times.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#8C6508] tabular-nums shrink-0">03.</span>
                  <span>Meet the school team and review official academic placement and fee schedules directly.</span>
                </li>
              </ol>
            </div>

            <div className="bg-white border border-slate-200 rounded-md p-6">
              <div className="flex items-center gap-2 text-[#0B1F3A] mb-2">
                <ShieldCheck className="w-5 h-5 text-[#8C6508]" />
                <h3 className="font-serif text-lg font-semibold">Privacy Notice</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Bright International School respects family and child privacy. Personal information
                submitted in admissions or visit forms is collected strictly for enquiry follow-up.
                No student names, photos, or records are ever published on this public website
                without explicit written parental consent.
              </p>
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                Note: Live email delivery and secure server storage require connecting a separate
                backend/email integration before launch.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
