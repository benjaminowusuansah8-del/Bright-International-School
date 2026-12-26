import { useState, useEffect } from 'react';
import { X, Plus, Trash2, Download, Upload, RotateCcw, Check } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { EventItem, FutureLearningArea, NewsItem } from '../types';

type EditorTab = 'contact' | 'about' | 'news' | 'events' | 'future' | 'enquiries' | 'backup';

export function StaffEditorModal() {
  const {
    staffEditorOpen,
    setStaffEditorOpen,
    content,
    updateContent,
    resetContent,
    admissions,
    visits,
    messages,
    exportAllJson,
    importContentJson,
  } = useSchool();

  const [activeTab, setActiveTab] = useState<EditorTab>('contact');
  const [savedNotice, setSavedNotice] = useState('');
  const [importError, setImportError] = useState('');

  // Quick add forms for News & Events
  const [newNewsTitle, setNewNewsTitle] = useState('');
  const [newNewsCategory, setNewNewsCategory] = useState<NewsItem['category']>('Announcement');
  const [newNewsDate, setNewNewsDate] = useState('');
  const [newNewsSummary, setNewNewsSummary] = useState('');

  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDate, setNewEventDate] = useState('');
  const [newEventTime, setNewEventTime] = useState('');
  const [newEventLocation, setNewEventLocation] = useState('Bright International School, Kwadaso Agric Nzema');
  const [newEventDesc, setNewEventDesc] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && staffEditorOpen) {
        setStaffEditorOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [staffEditorOpen, setStaffEditorOpen]);

  if (!staffEditorOpen) return null;

  const flashSaved = (msg = 'Changes saved to this browser.') => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 2600);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([exportAllJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bright-international-school-data.json';
    a.click();
    URL.revokeObjectURL(url);
    flashSaved('JSON backup downloaded.');
  };

  const handleImportFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importContentJson(String(reader.result ?? ''));
      if (result.ok) {
        setImportError('');
        flashSaved('School content imported successfully.');
      } else {
        setImportError(result.error ?? 'Import failed.');
      }
    };
    reader.readAsText(file);
  };

  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNewsTitle.trim() || !newNewsSummary.trim()) return;
    const entry: NewsItem = {
      id: `news-${Date.now()}`,
      title: newNewsTitle.trim(),
      category: newNewsCategory,
      date: newNewsDate.trim() || 'Date to be confirmed',
      summary: newNewsSummary.trim(),
      body: newNewsSummary.trim(),
    };
    updateContent((prev) => ({ ...prev, news: [entry, ...prev.news] }));
    setNewNewsTitle('');
    setNewNewsDate('');
    setNewNewsSummary('');
    flashSaved('News item added.');
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;
    const entry: EventItem = {
      id: `evt-${Date.now()}`,
      title: newEventTitle.trim(),
      dateLabel: newEventDate.trim() || 'Date to be confirmed',
      timeLabel: newEventTime.trim() || 'Time to be confirmed',
      location: newEventLocation.trim() || 'Main Campus',
      category: 'School Event',
      description: newEventDesc.trim() || 'Event details to be confirmed by school staff.',
    };
    updateContent((prev) => ({ ...prev, events: [entry, ...prev.events] }));
    setNewEventTitle('');
    setNewEventDate('');
    setNewEventTime('');
    setNewEventDesc('');
    flashSaved('Event added.');
  };

  const tabs: { id: EditorTab; label: string }[] = [
    { id: 'contact', label: 'Contact & WhatsApp' },
    { id: 'about', label: 'About & Headteacher' },
    { id: 'news', label: `News (${content.news.length})` },
    { id: 'events', label: `Events (${content.events.length})` },
    { id: 'future', label: 'Future Learning' },
    { id: 'enquiries', label: `Enquiries (${admissions.length + visits.length + messages.length})` },
    { id: 'backup', label: 'Export / Reset' },
  ];

  const inputCls =
    'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#C69214]/40';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071426]/70 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="staff-editor-title"
    >
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-lg shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-4 bg-[#0B1F3A] text-white">
          <div>
            <h2 id="staff-editor-title" className="font-serif text-xl font-semibold">
              Staff Content Editor
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Updates apply immediately in this browser (localStorage). Publishing changes to all public
              visitors requires connecting a CMS or database backend.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setStaffEditorOpen(false)}
            aria-label="Close Staff Content Editor"
            className="p-2 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="flex items-center gap-1 px-4 py-2 bg-[#F8F9FC] border-b border-slate-200 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {savedNotice && (
          <div className="px-6 py-2 bg-[#FBF4DE] text-[#0B1F3A] text-xs font-medium flex items-center gap-2 border-b border-[#C69214]/30">
            <Check className="w-4 h-4 text-[#8C6508]" />
            {savedNotice}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'contact' && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">
                Enter the school’s verified contact details below. Adding a valid WhatsApp number (with
                country code, e.g. 233XXXXXXXXX) automatically enables the WhatsApp enquiry button on
                the Contact page and footer.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Official Phone Number</label>
                  <input
                    type="text"
                    value={content.contact.phoneDisplay}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateContent((p) => ({ ...p, contact: { ...p.contact, phoneDisplay: val } }));
                    }}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Official Email Address</label>
                  <input
                    type="text"
                    value={content.contact.emailDisplay}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateContent((p) => ({ ...p, contact: { ...p.contact, emailDisplay: val } }));
                    }}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Official WhatsApp Number (digits only, e.g. 233...)
                  </label>
                  <input
                    type="text"
                    placeholder="Leave blank until officially supplied"
                    value={content.contact.whatsappNumber}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateContent((p) => ({ ...p, contact: { ...p.contact, whatsappNumber: val } }));
                    }}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Office & Visiting Hours</label>
                  <input
                    type="text"
                    value={content.contact.officeHours}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateContent((p) => ({ ...p, contact: { ...p.contact, officeHours: val } }));
                    }}
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Street / Landmark / GhanaPostGPS Note
                  </label>
                  <input
                    type="text"
                    value={content.contact.landmarkNote}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateContent((p) => ({ ...p, contact: { ...p.contact, landmarkNote: val } }));
                    }}
                    className={inputCls}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => flashSaved('Contact details saved.')}
                className="px-4 py-2 text-sm font-semibold bg-[#0B1F3A] text-white rounded-md hover:bg-[#132E52] cursor-pointer"
              >
                Save Contact Info
              </button>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Vision Statement</label>
                <textarea
                  rows={3}
                  value={content.vision}
                  onChange={(e) => updateContent((p) => ({ ...p, vision: e.target.value }))}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mission Statement</label>
                <textarea
                  rows={3}
                  value={content.mission}
                  onChange={(e) => updateContent((p) => ({ ...p, mission: e.target.value }))}
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Headteacher Name</label>
                  <input
                    type="text"
                    value={content.headteacherName}
                    onChange={(e) => updateContent((p) => ({ ...p, headteacherName: e.target.value }))}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Headteacher Title</label>
                  <input
                    type="text"
                    value={content.headteacherTitle}
                    onChange={(e) => updateContent((p) => ({ ...p, headteacherTitle: e.target.value }))}
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Headteacher Welcome Message (separate paragraphs with blank line)
                </label>
                <textarea
                  rows={5}
                  value={content.headteacherMessage.join('\n\n')}
                  onChange={(e) =>
                    updateContent((p) => ({
                      ...p,
                      headteacherMessage: e.target.value
                        .split(/\n{2,}/)
                        .map((s) => s.trim())
                        .filter(Boolean),
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <button
                type="button"
                onClick={() => flashSaved('About section saved.')}
                className="px-4 py-2 text-sm font-semibold bg-[#0B1F3A] text-white rounded-md hover:bg-[#132E52] cursor-pointer"
              >
                Save About Updates
              </button>
            </div>
          )}

          {activeTab === 'news' && (
            <div className="space-y-6">
              <form onSubmit={handleAddNews} className="bg-[#F8F9FC] p-4 rounded-md border border-slate-200 space-y-3">
                <h3 className="text-sm font-semibold text-[#0B1F3A]">Add News Item</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    required
                    placeholder="Headline"
                    value={newNewsTitle}
                    onChange={(e) => setNewNewsTitle(e.target.value)}
                    className={`sm:col-span-2 ${inputCls}`}
                  />
                  <select
                    value={newNewsCategory}
                    onChange={(e) => setNewNewsCategory(e.target.value as NewsItem['category'])}
                    className={inputCls}
                  >
                    <option value="Announcement">Announcement</option>
                    <option value="Academics">Academics</option>
                    <option value="Admissions">Admissions</option>
                    <option value="Community">Community</option>
                  </select>
                </div>
                <input
                  placeholder="Date label (e.g. 15 January 2027)"
                  value={newNewsDate}
                  onChange={(e) => setNewNewsDate(e.target.value)}
                  className={inputCls}
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Short summary / announcement body"
                  value={newNewsSummary}
                  onChange={(e) => setNewNewsSummary(e.target.value)}
                  className={inputCls}
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#0B1F3A] text-white rounded-md hover:bg-[#132E52] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add News
                </button>
              </form>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-md">
                {content.news.map((item) => (
                  <div key={item.id} className="p-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        {item.category} · {item.date}
                      </p>
                      <p className="text-sm font-semibold text-[#0B1F3A] mt-0.5">{item.title}</p>
                      <p className="text-xs text-slate-600 mt-1">{item.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        updateContent((p) => ({ ...p, news: p.news.filter((n) => n.id !== item.id) }));
                        flashSaved('News item removed.');
                      }}
                      aria-label={`Remove ${item.title}`}
                      className="p-2 text-slate-400 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'events' && (
            <div className="space-y-6">
              <form onSubmit={handleAddEvent} className="bg-[#F8F9FC] p-4 rounded-md border border-slate-200 space-y-3">
                <h3 className="text-sm font-semibold text-[#0B1F3A]">Add Upcoming Event</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Event title"
                    value={newEventTitle}
                    onChange={(e) => setNewEventTitle(e.target.value)}
                    className={inputCls}
                  />
                  <input
                    placeholder="Location"
                    value={newEventLocation}
                    onChange={(e) => setNewEventLocation(e.target.value)}
                    className={inputCls}
                  />
                  <input
                    placeholder="Date (e.g. 22 February 2027)"
                    value={newEventDate}
                    onChange={(e) => setNewEventDate(e.target.value)}
                    className={inputCls}
                  />
                  <input
                    placeholder="Time (e.g. 9:00 AM)"
                    value={newEventTime}
                    onChange={(e) => setNewEventTime(e.target.value)}
                    className={inputCls}
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Short description"
                  value={newEventDesc}
                  onChange={(e) => setNewEventDesc(e.target.value)}
                  className={inputCls}
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#0B1F3A] text-white rounded-md hover:bg-[#132E52] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Event
                </button>
              </form>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-md">
                {content.events.map((evt) => (
                  <div key={evt.id} className="p-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        {evt.dateLabel} · {evt.timeLabel}
                      </p>
                      <p className="text-sm font-semibold text-[#0B1F3A] mt-0.5">{evt.title}</p>
                      <p className="text-xs text-slate-600 mt-1">{evt.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        updateContent((p) => ({ ...p, events: p.events.filter((x) => x.id !== evt.id) }));
                        flashSaved('Event removed.');
                      }}
                      aria-label={`Remove ${evt.title}`}
                      className="p-2 text-slate-400 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'future' && (
            <div className="space-y-3">
              <p className="text-sm text-slate-600">
                Update each 21st-century learning area as the school confirms which programmes are active,
                piloting, or still proposed.
              </p>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-md">
                {content.futureLearningAreas.map((area) => (
                  <div key={area.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">
                        {area.number}. {area.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{area.summary}</p>
                    </div>
                    <select
                      aria-label={`Status for ${area.title}`}
                      value={area.status}
                      onChange={(e) => {
                        const status = e.target.value as FutureLearningArea['status'];
                        updateContent((p) => ({
                          ...p,
                          futureLearningAreas: p.futureLearningAreas.map((a) =>
                            a.id === area.id ? { ...a, status } : a
                          ),
                        }));
                        flashSaved('Programme status updated.');
                      }}
                      className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-800 shrink-0"
                    >
                      <option value="Proposed Learning Area">Proposed Learning Area</option>
                      <option value="Planned Pilot">Planned Pilot</option>
                      <option value="Confirmed Active">Confirmed Active</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'enquiries' && (
            <div className="space-y-5">
              <p className="text-xs text-slate-600 bg-[#F8F9FC] p-3 rounded-md border border-slate-200">
                These entries are stored locally in this browser only. For real school operations, connect
                a secure server-side email service or database so admissions staff receive submissions
                automatically.
              </p>

              <div>
                <h3 className="text-sm font-semibold text-[#0B1F3A] mb-2">
                  Admissions Enquiries ({admissions.length})
                </h3>
                {admissions.length === 0 ? (
                  <p className="text-xs text-slate-500">No admissions enquiries submitted in this browser yet.</p>
                ) : (
                  <div className="space-y-2">
                    {admissions.map((a) => (
                      <div key={a.id} className="p-3 border border-slate-200 rounded-md text-xs">
                        <p className="font-semibold text-[#0B1F3A]">
                          {a.id} · {a.parentName} ({a.intendedClass}, {a.preferredAcademicYear})
                        </p>
                        <p className="text-slate-600 mt-0.5">
                          Child: {a.childName} · Phone: {a.phone} · Email: {a.email}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#0B1F3A] mb-2">
                  Campus Visit Requests ({visits.length})
                </h3>
                {visits.length === 0 ? (
                  <p className="text-xs text-slate-500">No visit requests submitted in this browser yet.</p>
                ) : (
                  <div className="space-y-2">
                    {visits.map((v) => (
                      <div key={v.id} className="p-3 border border-slate-200 rounded-md text-xs">
                        <p className="font-semibold text-[#0B1F3A]">
                          {v.id} · {v.parentName} · {v.preferredDate} ({v.preferredTime})
                        </p>
                        <p className="text-slate-600 mt-0.5">
                          Interest: {v.levelOfInterest} · Phone: {v.phone}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#0B1F3A] mb-2">
                  Contact Messages ({messages.length})
                </h3>
                {messages.length === 0 ? (
                  <p className="text-xs text-slate-500">No contact messages submitted in this browser yet.</p>
                ) : (
                  <div className="space-y-2">
                    {messages.map((m) => (
                      <div key={m.id} className="p-3 border border-slate-200 rounded-md text-xs">
                        <p className="font-semibold text-[#0B1F3A]">
                          {m.id} · {m.subject} — {m.fullName}
                        </p>
                        <p className="text-slate-600 mt-0.5">{m.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'backup' && (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#0B1F3A] text-white rounded-md hover:bg-[#132E52] cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Export Site Data (JSON)
                </button>
                <label className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border border-slate-300 text-slate-800 rounded-md hover:bg-slate-50 cursor-pointer">
                  <Upload className="w-4 h-4" />
                  Import Content JSON
                  <input
                    type="file"
                    accept="application/json"
                    className="sr-only"
                    onChange={(e) => handleImportFile(e.target.files?.[0])}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    resetContent();
                    flashSaved('Default placeholder content restored.');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border border-red-200 text-red-700 rounded-md hover:bg-red-50 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset to Defaults
                </button>
              </div>
              {importError && <p className="text-xs text-red-700">{importError}</p>}
              <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                To deploy a permanent multi-staff editing dashboard, email forwarding for admissions
                forms, or file uploads for PDF handbooks and school photos, connect a dedicated CMS /
                backend database and email delivery service.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
