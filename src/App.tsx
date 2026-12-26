import { SchoolProvider, useSchool } from './context/SchoolContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StaffEditorModal } from './components/StaffEditorModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { ProgrammeDetailPage } from './pages/ProgrammeDetailPage';
import { FutureLearningPage } from './pages/FutureLearningPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { SchoolLifePage } from './pages/SchoolLifePage';
import { NewsEventsPage } from './pages/NewsEventsPage';
import { ContactPage } from './pages/ContactPage';
import { PortalPage } from './pages/PortalPage';

function AppRoutes() {
  const { route } = useSchool();

  const renderPage = () => {
    switch (route) {
      case 'about':
        return <AboutPage />;
      case 'academics':
        return <AcademicsPage />;
      case 'nursery':
        return <ProgrammeDetailPage programmeId="nursery" />;
      case 'primary':
        return <ProgrammeDetailPage programmeId="primary" />;
      case 'jhs':
        return <ProgrammeDetailPage programmeId="jhs" />;
      case 'future-learning':
        return <FutureLearningPage />;
      case 'admissions':
        return <AdmissionsPage />;
      case 'school-life':
        return <SchoolLifePage />;
      case 'news':
        return <NewsEventsPage />;
      case 'contact':
        return <ContactPage />;
      case 'portal':
        return <PortalPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0B1F3A] focus:text-white focus:rounded-md"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer />
      <StaffEditorModal />
    </div>
  );
}

export default function App() {
  return (
    <SchoolProvider>
      <AppRoutes />
    </SchoolProvider>
  );
}
