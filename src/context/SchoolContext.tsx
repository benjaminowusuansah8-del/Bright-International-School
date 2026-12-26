import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  AdmissionEnquiry,
  ContactMessage,
  RouteId,
  SchoolContent,
  VisitEnquiry,
} from '../types';
import { DEFAULT_SCHOOL_CONTENT, PAGE_META } from '../data/defaultContent';

const STORAGE_KEYS = {
  content: 'bis_school_content_v1',
  admissions: 'bis_admissions_enquiries_v1',
  visits: 'bis_visit_enquiries_v1',
  messages: 'bis_contact_messages_v1',
} as const;

const VALID_ROUTES: RouteId[] = [
  'home',
  'about',
  'academics',
  'nursery',
  'primary',
  'jhs',
  'future-learning',
  'admissions',
  'school-life',
  'news',
  'contact',
  'portal',
];

function parseHashRoute(): RouteId {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  if (VALID_ROUTES.includes(raw as RouteId)) {
    return raw as RouteId;
  }
  return 'home';
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface SchoolContextValue {
  route: RouteId;
  navigate: (next: RouteId) => void;
  content: SchoolContent;
  updateContent: (updater: (prev: SchoolContent) => SchoolContent) => void;
  resetContent: () => void;
  admissions: AdmissionEnquiry[];
  addAdmission: (entry: Omit<AdmissionEnquiry, 'id' | 'submittedAt'>) => AdmissionEnquiry;
  visits: VisitEnquiry[];
  addVisit: (entry: Omit<VisitEnquiry, 'id' | 'submittedAt'>) => VisitEnquiry;
  messages: ContactMessage[];
  addMessage: (entry: Omit<ContactMessage, 'id' | 'submittedAt'>) => ContactMessage;
  staffEditorOpen: boolean;
  setStaffEditorOpen: (open: boolean) => void;
  exportAllJson: () => string;
  importContentJson: (raw: string) => { ok: boolean; error?: string };
}

const SchoolContext = createContext<SchoolContextValue | null>(null);

export function SchoolProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RouteId>(() =>
    typeof window !== 'undefined' ? parseHashRoute() : 'home'
  );
  const [content, setContent] = useState<SchoolContent>(() => {
    const stored = loadFromStorage<SchoolContent>(STORAGE_KEYS.content, DEFAULT_SCHOOL_CONTENT);
    const contact = stored.contact ?? DEFAULT_SCHOOL_CONTENT.contact;
    const isOldPhone =
      !contact.phoneDisplay || contact.phoneDisplay.includes('to be supplied');
    const isOldEmail =
      !contact.emailDisplay || contact.emailDisplay.includes('to be supplied');
    const isOldWhatsapp = !contact.whatsappNumber || !contact.whatsappNumber.trim();
    if (isOldPhone || isOldEmail || isOldWhatsapp) {
      return {
        ...stored,
        contact: {
          ...contact,
          phoneDisplay: isOldPhone ? DEFAULT_SCHOOL_CONTENT.contact.phoneDisplay : contact.phoneDisplay,
          emailDisplay: isOldEmail ? DEFAULT_SCHOOL_CONTENT.contact.emailDisplay : contact.emailDisplay,
          whatsappNumber: isOldWhatsapp ? DEFAULT_SCHOOL_CONTENT.contact.whatsappNumber : contact.whatsappNumber,
        },
      };
    }
    return stored;
  });
  const [admissions, setAdmissions] = useState<AdmissionEnquiry[]>(() =>
    loadFromStorage(STORAGE_KEYS.admissions, [])
  );
  const [visits, setVisits] = useState<VisitEnquiry[]>(() =>
    loadFromStorage(STORAGE_KEYS.visits, [])
  );
  const [messages, setMessages] = useState<ContactMessage[]>(() =>
    loadFromStorage(STORAGE_KEYS.messages, [])
  );
  const [staffEditorOpen, setStaffEditorOpen] = useState(false);

  // Sync hash changes (browser back/forward)
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update SEO document title and meta description per active page
  useEffect(() => {
    const meta = PAGE_META[route];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', meta.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', meta.description);
    }
  }, [route]);

  // Persist to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.content, JSON.stringify(content));
    } catch {
      // Ignore storage quota issues
    }
  }, [content]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.admissions, JSON.stringify(admissions));
    } catch {
      // Ignore storage quota issues
    }
  }, [admissions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.visits, JSON.stringify(visits));
    } catch {
      // Ignore storage quota issues
    }
  }, [visits]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messages));
    } catch {
      // Ignore storage quota issues
    }
  }, [messages]);

  const navigate = useCallback((next: RouteId) => {
    setRoute(next);
    window.location.hash = next === 'home' ? '' : `#/${next}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateContent = useCallback((updater: (prev: SchoolContent) => SchoolContent) => {
    setContent((prev) => updater(prev));
  }, []);

  const resetContent = useCallback(() => {
    setContent(DEFAULT_SCHOOL_CONTENT);
  }, []);

  const addAdmission = useCallback(
    (entry: Omit<AdmissionEnquiry, 'id' | 'submittedAt'>): AdmissionEnquiry => {
      const refNum = `BIS-ADM-${Math.floor(100000 + Math.random() * 900000)}`;
      const record: AdmissionEnquiry = {
        ...entry,
        id: refNum,
        submittedAt: new Date().toISOString(),
      };
      setAdmissions((prev) => [record, ...prev]);
      return record;
    },
    []
  );

  const addVisit = useCallback(
    (entry: Omit<VisitEnquiry, 'id' | 'submittedAt'>): VisitEnquiry => {
      const refNum = `BIS-VIS-${Math.floor(100000 + Math.random() * 900000)}`;
      const record: VisitEnquiry = {
        ...entry,
        id: refNum,
        submittedAt: new Date().toISOString(),
      };
      setVisits((prev) => [record, ...prev]);
      return record;
    },
    []
  );

  const addMessage = useCallback(
    (entry: Omit<ContactMessage, 'id' | 'submittedAt'>): ContactMessage => {
      const refNum = `BIS-MSG-${Math.floor(100000 + Math.random() * 900000)}`;
      const record: ContactMessage = {
        ...entry,
        id: refNum,
        submittedAt: new Date().toISOString(),
      };
      setMessages((prev) => [record, ...prev]);
      return record;
    },
    []
  );

  const exportAllJson = useCallback(() => {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        content,
        admissions,
        visits,
        messages,
      },
      null,
      2
    );
  }, [content, admissions, visits, messages]);

  const importContentJson = useCallback((raw: string) => {
    try {
      const parsed = JSON.parse(raw);
      const nextContent = parsed.content ?? parsed;
      if (!nextContent || !nextContent.schoolName || !Array.isArray(nextContent.programmes)) {
        return { ok: false, error: 'JSON does not match the school content structure.' };
      }
      setContent(nextContent as SchoolContent);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON file. Please check the file formatting.' };
    }
  }, []);

  return (
    <SchoolContext.Provider
      value={{
        route,
        navigate,
        content,
        updateContent,
        resetContent,
        admissions,
        addAdmission,
        visits,
        addVisit,
        messages,
        addMessage,
        staffEditorOpen,
        setStaffEditorOpen,
        exportAllJson,
        importContentJson,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  const ctx = useContext(SchoolContext);
  if (!ctx) {
    throw new Error('useSchool must be used within SchoolProvider');
  }
  return ctx;
}
