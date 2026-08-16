import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookServiceModal } from './components/BookServiceModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ResumeServicesPage } from './pages/ResumeServicesPage';
import { ResumeSubmissionPage } from './pages/ResumeSubmissionPage';
import { InterviewPrepPage } from './pages/InterviewPrepPage';
import { GDPrepPage } from './pages/GDPrepPage';
import { CyberSecurityPage } from './pages/CyberSecurityPage';
import { ProgrammingCoursesPage } from './pages/ProgrammingCoursesPage';
import { CoursesPage } from './pages/CoursesPage';
import { JobsPage } from './pages/JobsPage';
import { JobReferralPage } from './pages/JobReferralPage';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [bookModalService, setBookModalService] = useState<string>('Career Guidance');

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Global secret key combination: Ctrl + Shift + A (or Cmd + Shift + A)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        handleNavigate('admin-login');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenBookModal = (serviceName?: string) => {
    if (serviceName) {
      setBookModalService(serviceName);
    } else {
      setBookModalService('Career Guidance');
    }
    setIsBookModalOpen(true);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} onOpenBookModal={handleOpenBookModal} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} onOpenBookModal={() => handleOpenBookModal('General Career Guidance')} />;
      case 'services':
        return <ServicesPage onNavigate={handleNavigate} onOpenBookModal={handleOpenBookModal} />;
      case 'resume-services':
        return <ResumeServicesPage onNavigate={handleNavigate} onOpenBookModal={handleOpenBookModal} />;
      case 'submit-resume':
        return <ResumeSubmissionPage onNavigate={handleNavigate} />;
      case 'interview-prep':
        return <InterviewPrepPage onNavigate={handleNavigate} onOpenBookModal={handleOpenBookModal} />;
      case 'gd-prep':
        return <GDPrepPage onNavigate={handleNavigate} onOpenBookModal={handleOpenBookModal} />;
      case 'cyber-security':
        return <CyberSecurityPage onNavigate={handleNavigate} onOpenBookModal={handleOpenBookModal} />;
      case 'programming-courses':
        return <ProgrammingCoursesPage onNavigate={handleNavigate} onOpenBookModal={handleOpenBookModal} />;
      case 'courses':
        return <CoursesPage onNavigate={handleNavigate} onOpenBookModal={handleOpenBookModal} />;
      case 'jobs':
      case 'walk-ins':
        return <JobsPage onNavigate={handleNavigate} />;
      case 'job-referrals':
        return <JobReferralPage onNavigate={handleNavigate} />;
      case 'book-service':
        return <ServicesPage onNavigate={handleNavigate} onOpenBookModal={handleOpenBookModal} />;
      case 'contact':
        return <AboutPage onNavigate={handleNavigate} onOpenBookModal={() => handleOpenBookModal('Contact Enquiry')} />;
      case 'admin-login':
      case 'admin-dashboard':
        return <AdminPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} onOpenBookModal={handleOpenBookModal} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F2EA] text-[#243127] selection:bg-[#D9A400]/30 font-sans">
      <Navbar activePage={currentPage} onNavigate={handleNavigate} onOpenBookModal={handleOpenBookModal} />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer onNavigate={handleNavigate} onOpenBookModal={handleOpenBookModal} />

      <BookServiceModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
        defaultService={bookModalService}
      />
    </div>
  );
}
