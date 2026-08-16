import React, { useState } from 'react';
import { PageId, JobOpportunity, WalkInInterview, CourseItem, SiteSettings } from '../types';
import { 
  getJobs, saveJob, deleteJob,
  getWalkIns, saveWalkIn, deleteWalkIn,
  getCourses, saveCourse, deleteCourse,
  getTestimonials, saveTestimonials, TestimonialItem,
  getResumes, updateResumeStatus,
  getServiceBookings, updateBookingStatus, deleteBooking,
  getReferrals, updateReferralStatus, deleteReferral,
  getContactEnquiries, updateEnquiryStatus, deleteEnquiry,
  getSiteSettings, saveSiteSettings,
  isAdminLoggedIn, setAdminLoggedIn
} from '../data/store';
import { 
  Lock, 
  LogOut, 
  Plus, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  Layout, 
  Briefcase, 
  Users, 
  BookOpen, 
  FileText, 
  Calendar, 
  MessageSquare, 
  Save, 
  Sparkles, 
  Download,
  Building2, 
  MapPin, 
  Search, 
  Filter, 
  Clock, 
  ShieldCheck, 
  Eye, 
  Settings,
  Phone,
  Mail,
  Home
} from 'lucide-react';

interface AdminPageProps {
  onNavigate: (page: PageId) => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ onNavigate }) => {
  const [loggedIn, setLoggedIn] = useState(isAdminLoggedIn());
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Active Tab in Admin Panel
  const [activeTab, setActiveTab] = useState<
    'settings' | 'jobs' | 'walkins' | 'courses' | 'testimonials' | 'resumes' | 'bookings' | 'referrals' | 'enquiries'
  >('settings');

  // Notification Banner State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUser = username.trim().toLowerCase();
    const cleanPass = password.trim();

    const isEmailValid = cleanUser === 'careeradvisor.blr@gmail.com';
    const isPassValid = cleanPass === 'Suffi.Career@blr';

    if (isEmailValid && isPassValid) {
      setAdminLoggedIn(true);
      setLoggedIn(true);
      setLoginError('');
      showToast('Welcome to Admin Portal');
    } else {
      setLoginError('Invalid administrator credentials.');
    }
  };

  const handleLogout = () => {
    setAdminLoggedIn(false);
    setLoggedIn(false);
  };

  // State for Editable Data
  const [siteSettings, setSettingsState] = useState<SiteSettings>(getSiteSettings());
  const [jobs, setJobsState] = useState<JobOpportunity[]>(getJobs());
  const [walkins, setWalkinsState] = useState<WalkInInterview[]>(getWalkIns());
  const [courses, setCoursesState] = useState<CourseItem[]>(getCourses());
  const [testimonials, setTestimonialsState] = useState<TestimonialItem[]>(getTestimonials());
  const [resumes, setResumesState] = useState(getResumes());
  const [bookings, setBookingsState] = useState(getServiceBookings());
  const [referrals, setReferralsState] = useState(getReferrals());
  const [enquiries, setEnquiriesState] = useState(getContactEnquiries());

  // Search & Filter States
  const [resumeSearch, setResumeSearch] = useState('');
  const [jobSearch, setJobSearch] = useState('');

  // Modals for Create/Edit
  const [editingJob, setEditingJob] = useState<Partial<JobOpportunity> | null>(null);
  const [editingWalkIn, setEditingWalkIn] = useState<Partial<WalkInInterview> | null>(null);
  const [editingCourse, setEditingCourse] = useState<Partial<CourseItem> | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Partial<TestimonialItem> | null>(null);

  // --- SAVE SITE SETTINGS ---
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveSiteSettings(siteSettings);
    showToast('Site settings & Hero section updated successfully!');
  };

  // --- JOB HANDLERS ---
  const handleSaveJobModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingJob?.jobRole || !editingJob?.companyName) return;

    saveJob({
      id: editingJob.id,
      companyName: editingJob.companyName || '',
      jobRole: editingJob.jobRole || '',
      location: editingJob.location || 'Hyderabad, TS',
      experience: editingJob.experience || '0-2 Years',
      qualification: editingJob.qualification || 'Any Graduate',
      jobType: editingJob.jobType || 'Full-Time',
      interviewType: editingJob.interviewType || 'Online',
      category: editingJob.category || 'Freshers',
      deadline: editingJob.deadline || '2026-12-31',
      description: editingJob.description || '',
      requirements: editingJob.requirements || ['Good communication skills', 'Basic domain knowledge'],
      salaryRange: editingJob.salaryRange || 'As per industry standards',
      status: editingJob.status || 'Active'
    });

    setJobsState(getJobs());
    setEditingJob(null);
    showToast('Job listing saved successfully!');
  };

  const handleDeleteJob = (id: string) => {
    if (confirm('Are you sure you want to delete this job listing?')) {
      deleteJob(id);
      setJobsState(getJobs());
      showToast('Job listing deleted.');
    }
  };

  // --- WALK-IN HANDLERS ---
  const handleSaveWalkInModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingWalkIn?.position || !editingWalkIn?.companyName) return;

    saveWalkIn({
      id: editingWalkIn.id,
      companyName: editingWalkIn.companyName || '',
      position: editingWalkIn.position || '',
      location: editingWalkIn.location || 'Hyderabad, TS',
      interviewDate: editingWalkIn.interviewDate || '2026-08-20',
      interviewTime: editingWalkIn.interviewTime || '10:00 AM - 2:00 PM',
      eligibility: editingWalkIn.eligibility || 'Any Graduate / Freshers',
      experience: editingWalkIn.experience || '0-1 Years',
      salaryCtc: editingWalkIn.salaryCtc || '₹2.5L - ₹4.0L LPA',
      venue: editingWalkIn.venue || 'CAC Main Campus, Hitec City',
      requiredDocuments: editingWalkIn.requiredDocuments || ['2 Copies of Resume', 'ID Proof', 'Academic Certificates'],
      status: editingWalkIn.status || 'Upcoming'
    });

    setWalkinsState(getWalkIns());
    setEditingWalkIn(null);
    showToast('Walk-in interview saved successfully!');
  };

  const handleDeleteWalkIn = (id: string) => {
    if (confirm('Delete this walk-in interview record?')) {
      deleteWalkIn(id);
      setWalkinsState(getWalkIns());
      showToast('Walk-in interview deleted.');
    }
  };

  // --- COURSE HANDLERS ---
  const handleSaveCourseModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCourse?.title) return;

    let topicsList: string[] = [];
    if (Array.isArray(editingCourse.topics)) {
      topicsList = editingCourse.topics.map(t => t.trim()).filter(Boolean);
    } else if (typeof editingCourse.topics === 'string') {
      topicsList = (editingCourse.topics as string).split('\n').map(t => t.trim()).filter(Boolean);
    }

    if (topicsList.length === 0) {
      topicsList = ['Core Conceptual Modules', 'Hands-on Practical Labs & Case Studies'];
    }

    saveCourse({
      id: editingCourse.id,
      title: editingCourse.title || '',
      category: editingCourse.category || 'Cyber Security',
      description: editingCourse.description || '',
      level: editingCourse.level || 'Beginner',
      duration: editingCourse.duration || '2.5 Months (80 Hours)',
      mode: editingCourse.mode || 'Hybrid',
      topics: topicsList,
      careerRelevance: editingCourse.careerRelevance || 'Prepares candidate for entry-level and intermediate industry job roles.',
      feesPlaceholder: editingCourse.feesPlaceholder || 'Contact Institute for Customized Batch Fees',
      instructorPlaceholder: editingCourse.instructorPlaceholder || 'Industry Technical Specialist',
      status: editingCourse.status || 'Active'
    });

    setCoursesState(getCourses());
    setEditingCourse(null);
    showToast('Course program saved successfully!');
  };

  const handleDeleteCourse = (id: string) => {
    if (confirm('Delete this course from catalog?')) {
      deleteCourse(id);
      setCoursesState(getCourses());
      showToast('Course removed.');
    }
  };

  // --- TESTIMONIAL HANDLERS ---
  const handleSaveTestimonialModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial?.name || !editingTestimonial?.comment) return;

    const currentList = getTestimonials();
    let updatedList: TestimonialItem[] = [];

    if (editingTestimonial.id) {
      updatedList = currentList.map(t => t.id === editingTestimonial.id ? { ...t, ...editingTestimonial } as TestimonialItem : t);
    } else {
      const newItem: TestimonialItem = {
        id: `t-${Date.now()}`,
        name: editingTestimonial.name || '',
        role: editingTestimonial.role || 'Placed Candidate',
        comment: editingTestimonial.comment || '',
        isPlaceholder: false
      };
      updatedList = [newItem, ...currentList];
    }

    saveTestimonials(updatedList);
    setTestimonialsState(updatedList);
    setEditingTestimonial(null);
    showToast('Testimonial updated!');
  };

  const handleDeleteTestimonial = (id: string) => {
    if (confirm('Delete candidate review?')) {
      const currentList = getTestimonials();
      const updatedList = currentList.filter(t => t.id !== id);
      saveTestimonials(updatedList);
      setTestimonialsState(updatedList);
      showToast('Testimonial deleted.');
    }
  };

  // --- RESUME STATUS HANDLERS ---
  const handleUpdateResumeStatus = (id: string, status: any, notes?: string) => {
    updateResumeStatus(id, status, notes);
    setResumesState(getResumes());
    showToast(`Resume status updated to ${status}`);
  };

  // LOGIN SCREEN IF NOT AUTHENTICATED
  if (!loggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-8 shadow-xl gold-shadow flex flex-col gap-6">
          <div className="text-center flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-2xl bg-[#176B32]/10 border border-[#176B32]/20 flex items-center justify-center text-[#176B32] mb-1">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-serif-heading font-bold text-2xl text-[#0F4D25]">
              Administrator Portal
            </h1>
            <p className="text-xs text-[#665F56]">
              Sign in to manage website hero content, jobs, courses, and candidate submissions.
            </p>
          </div>

          {loginError && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl text-center font-medium">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0F4D25] mb-1 uppercase tracking-wider">
                Admin Email
              </label>
              <input
                type="email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter registered admin email"
                className="w-full px-4 py-2.5 rounded-xl border border-[#E3D7C8] bg-[#F7F2EA]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#176B32]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F4D25] mb-1 uppercase tracking-wider">
                Admin Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-2.5 rounded-xl border border-[#E3D7C8] bg-[#F7F2EA]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#176B32]"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-[#D9A400]" />
              <span>Login to Admin Panel</span>
            </button>
          </form>

          <div className="pt-4 border-t border-[#E3D7C8] text-center">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-xs text-[#665F56] hover:text-[#0F4D25] font-medium transition-colors"
            >
              &larr; Return to Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ADMIN DASHBOARD MAIN VIEW
  return (
    <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 py-8 flex flex-col gap-8">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-8 z-50 bg-[#0F4D25] text-[#FFFDF9] px-5 py-3 rounded-xl shadow-2xl border border-[#C99100] flex items-center gap-2 animate-in fade-in slide-in-from-top-4">
          <Sparkles className="w-4 h-4 text-[#D9A400]" />
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Admin Header Banner */}
      <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#176B32]/10 border border-[#176B32]/20 text-[#176B32] text-xs font-bold mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C99100]" />
            <span>Administrator Control Center</span>
          </div>
          <h1 className="font-serif-heading font-extrabold text-2xl sm:text-3xl text-[#0F4D25]">
            Career Advisor Consultancy CMS
          </h1>
          <p className="text-xs text-[#665F56] mt-1">
            Real-time control over hero text, contact numbers, job vacancies, courses, candidate submissions & bookings.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="px-4 py-2 bg-[#F7F2EA] hover:bg-[#E3D7C8]/50 text-[#0F4D25] text-xs font-bold rounded-xl border border-[#E3D7C8] flex items-center gap-1.5 transition-colors"
          >
            <Home className="w-4 h-4 text-[#C99100]" />
            <span>View Live Site</span>
          </button>

          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold rounded-xl border border-red-200 flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-4 shadow-xs">
          <div className="text-[11px] font-bold text-[#665F56] uppercase">Resumes Received</div>
          <div className="text-2xl font-extrabold text-[#0F4D25] mt-1">{resumes.length}</div>
        </div>

        <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-4 shadow-xs">
          <div className="text-[11px] font-bold text-[#665F56] uppercase">Active Jobs</div>
          <div className="text-2xl font-extrabold text-[#0F4D25] mt-1">{jobs.filter(j => j.status === 'Active').length}</div>
        </div>

        <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-4 shadow-xs">
          <div className="text-[11px] font-bold text-[#665F56] uppercase">Walk-In Drives</div>
          <div className="text-2xl font-extrabold text-[#0F4D25] mt-1">{walkins.length}</div>
        </div>

        <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-4 shadow-xs">
          <div className="text-[11px] font-bold text-[#665F56] uppercase">Courses Offered</div>
          <div className="text-2xl font-extrabold text-[#0F4D25] mt-1">{courses.length}</div>
        </div>

        <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-4 shadow-xs">
          <div className="text-[11px] font-bold text-[#665F56] uppercase">Service Bookings</div>
          <div className="text-2xl font-extrabold text-[#0F4D25] mt-1">{bookings.length}</div>
        </div>

        <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-4 shadow-xs">
          <div className="text-[11px] font-bold text-[#665F56] uppercase">Contact Enquiries</div>
          <div className="text-2xl font-extrabold text-[#0F4D25] mt-1">{enquiries.length}</div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#E3D7C8]">
        {[
          { id: 'settings', label: 'Hero & Site Settings', icon: Settings },
          { id: 'jobs', label: `Jobs (${jobs.length})`, icon: Briefcase },
          { id: 'walkins', label: `Walk-Ins (${walkins.length})`, icon: Users },
          { id: 'courses', label: `Courses (${courses.length})`, icon: BookOpen },
          { id: 'testimonials', label: `Testimonials (${testimonials.length})`, icon: MessageSquare },
          { id: 'resumes', label: `Resumes (${resumes.length})`, icon: FileText },
          { id: 'bookings', label: `Bookings (${bookings.length})`, icon: Calendar },
          { id: 'referrals', label: `Referrals (${referrals.length})`, icon: Sparkles },
          { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: Mail }
        ].map((tab) => {
          const IconComponent = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-[#176B32] text-[#FFFDF9] shadow-md border border-[#176B32]'
                  : 'bg-[#FFFDF9] text-[#665F56] hover:text-[#0F4D25] hover:bg-[#E3D7C8]/30 border border-[#E3D7C8]'
              }`}
            >
              <IconComponent className={`w-3.5 h-3.5 ${isActive ? 'text-[#D9A400]' : 'text-[#C99100]'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT SECTIONS */}

      {/* 1. HERO & SITE SETTINGS TAB */}
      {activeTab === 'settings' && (
        <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div className="border-b border-[#E3D7C8] pb-4">
            <h2 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
              Homepage Hero & Header Settings
            </h2>
            <p className="text-xs text-[#665F56]">
              Edit the exact texts, headlines, badges, and contact numbers displayed on the live website.
            </p>
          </div>

          <form onSubmit={handleSaveSettings} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#0F4D25] mb-1 uppercase tracking-wider">
                Hero Top Badge Tag
              </label>
              <input
                type="text"
                value={siteSettings.heroBadge}
                onChange={(e) => setSettingsState({ ...siteSettings, heroBadge: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E3D7C8] bg-[#F7F2EA]/40 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#176B32]"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#0F4D25] mb-1 uppercase tracking-wider">
                Hero Headline Text
              </label>
              <input
                type="text"
                value={siteSettings.heroHeadline}
                onChange={(e) => setSettingsState({ ...siteSettings, heroHeadline: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E3D7C8] bg-[#F7F2EA]/40 text-base font-serif-heading font-extrabold text-[#0F4D25] focus:outline-none focus:ring-2 focus:ring-[#176B32]"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#0F4D25] mb-1 uppercase tracking-wider">
                Hero Subtitle / Tagline Text
              </label>
              <textarea
                rows={3}
                value={siteSettings.heroTagline}
                onChange={(e) => setSettingsState({ ...siteSettings, heroTagline: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E3D7C8] bg-[#F7F2EA]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#176B32]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F4D25] mb-1 uppercase tracking-wider">
                Official Contact Phone Number
              </label>
              <input
                type="text"
                value={siteSettings.contactPhone}
                onChange={(e) => setSettingsState({ ...siteSettings, contactPhone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E3D7C8] bg-[#F7F2EA]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#176B32]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F4D25] mb-1 uppercase tracking-wider">
                Official Contact Email Address
              </label>
              <input
                type="email"
                value={siteSettings.contactEmail}
                onChange={(e) => setSettingsState({ ...siteSettings, contactEmail: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E3D7C8] bg-[#F7F2EA]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#176B32]"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#0F4D25] mb-1 uppercase tracking-wider">
                Office Address Displayed in Footer
              </label>
              <input
                type="text"
                value={siteSettings.officeAddress}
                onChange={(e) => setSettingsState({ ...siteSettings, officeAddress: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E3D7C8] bg-[#F7F2EA]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#176B32]"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#0F4D25] mb-1 uppercase tracking-wider">
                Top Announcement Banner Text
              </label>
              <input
                type="text"
                value={siteSettings.announcementBanner}
                onChange={(e) => setSettingsState({ ...siteSettings, announcementBanner: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E3D7C8] bg-[#F7F2EA]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#176B32]"
              />
            </div>

            <div className="md:col-span-2 pt-2">
              <button
                type="submit"
                className="px-6 py-3 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4 text-[#D9A400]" />
                <span>Save All Site Settings</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 2. JOBS MANAGEMENT TAB */}
      {activeTab === 'jobs' && (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FFFDF9] p-6 border border-[#E3D7C8] rounded-3xl">
            <div>
              <h2 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
                Manage Job Vacancies ({jobs.length})
              </h2>
              <p className="text-xs text-[#665F56]">
                Add new openings or update existing job roles displayed on the Jobs page.
              </p>
            </div>

            <button
              onClick={() => setEditingJob({})}
              className="px-5 py-2.5 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] text-xs font-bold rounded-xl shadow-md flex items-center gap-2 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4 text-[#D9A400]" />
              <span>Post New Job</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <div key={job.id} className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-6 shadow-xs flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      job.status === 'Active' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {job.status}
                    </span>
                    <span className="text-[11px] font-semibold text-[#C99100]">{job.category}</span>
                  </div>

                  <h3 className="font-bold text-base text-[#0F4D25]">{job.jobRole}</h3>
                  <div className="text-xs font-semibold text-[#665F56]">{job.companyName}</div>

                  <div className="flex flex-wrap gap-2 text-[11px] text-[#665F56] pt-1">
                    <span className="bg-[#F7F2EA] px-2 py-0.5 rounded border border-[#E3D7C8]">{job.location}</span>
                    <span className="bg-[#F7F2EA] px-2 py-0.5 rounded border border-[#E3D7C8]">{job.experience}</span>
                    <span className="bg-[#F7F2EA] px-2 py-0.5 rounded border border-[#E3D7C8]">{job.jobType}</span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#E3D7C8]/60">
                  <button
                    onClick={() => setEditingJob(job)}
                    className="p-2 text-[#0F4D25] hover:bg-[#F7F2EA] rounded-lg text-xs font-bold flex items-center gap-1 border border-[#E3D7C8]"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#C99100]" />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => handleDeleteJob(job.id)}
                    className="p-2 text-red-700 hover:bg-red-50 rounded-lg text-xs font-bold flex items-center gap-1 border border-red-200"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. WALK-INS TAB */}
      {activeTab === 'walkins' && (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FFFDF9] p-6 border border-[#E3D7C8] rounded-3xl">
            <div>
              <h2 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
                Manage Walk-In Interviews ({walkins.length})
              </h2>
              <p className="text-xs text-[#665F56]">
                Update walk-in recruitment drives, dates, times, and venues.
              </p>
            </div>

            <button
              onClick={() => setEditingWalkIn({})}
              className="px-5 py-2.5 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] text-xs font-bold rounded-xl shadow-md flex items-center gap-2 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4 text-[#D9A400]" />
              <span>Add Walk-In Drive</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {walkins.map((w) => (
              <div key={w.id} className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-6 shadow-xs flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#C99100]">{w.companyName}</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#176B32]/10 text-[#176B32]">
                      {w.status}
                    </span>
                  </div>

                  <h3 className="font-bold text-lg text-[#0F4D25]">{w.position}</h3>
                  <div className="text-xs text-[#665F56]">📍 Venue: {w.venue}</div>
                  <div className="text-xs text-[#665F56]">📅 Date & Time: {w.interviewDate} ({w.interviewTime})</div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#E3D7C8]/60">
                  <button
                    onClick={() => setEditingWalkIn(w)}
                    className="px-3 py-1.5 text-[#0F4D25] hover:bg-[#F7F2EA] rounded-lg text-xs font-bold flex items-center gap-1 border border-[#E3D7C8]"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#C99100]" />
                    <span>Edit Drive</span>
                  </button>

                  <button
                    onClick={() => handleDeleteWalkIn(w.id)}
                    className="px-3 py-1.5 text-red-700 hover:bg-red-50 rounded-lg text-xs font-bold flex items-center gap-1 border border-red-200"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. COURSES TAB */}
      {activeTab === 'courses' && (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FFFDF9] p-6 border border-[#E3D7C8] rounded-3xl">
            <div>
              <h2 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
                Manage Upskilling Courses ({courses.length})
              </h2>
              <p className="text-xs text-[#665F56]">
                Add or edit technical skill training programs offered to students.
              </p>
            </div>

            <button
              onClick={() => setEditingCourse({})}
              className="px-5 py-2.5 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] text-xs font-bold rounded-xl shadow-md flex items-center gap-2 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4 text-[#D9A400]" />
              <span>Add Course</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c) => (
              <div key={c.id} className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-6 shadow-xs flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#176B32] uppercase">{c.category}</span>
                    <span className="text-xs font-semibold text-[#665F56]">{c.duration}</span>
                  </div>

                  <h3 className="font-bold text-base text-[#0F4D25]">{c.title}</h3>
                  <p className="text-xs text-[#665F56] line-clamp-2">{c.description}</p>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#E3D7C8]/60">
                  <button
                    onClick={() => setEditingCourse(c)}
                    className="px-3 py-1.5 text-[#0F4D25] hover:bg-[#F7F2EA] rounded-lg text-xs font-bold flex items-center gap-1 border border-[#E3D7C8]"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#C99100]" />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => handleDeleteCourse(c.id)}
                    className="px-3 py-1.5 text-red-700 hover:bg-red-50 rounded-lg text-xs font-bold flex items-center gap-1 border border-red-200"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. TESTIMONIALS TAB */}
      {activeTab === 'testimonials' && (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FFFDF9] p-6 border border-[#E3D7C8] rounded-3xl">
            <div>
              <h2 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
                Candidate Reviews & Testimonials ({testimonials.length})
              </h2>
              <p className="text-xs text-[#665F56]">
                Add real student feedback and edit placeholder cards displayed on homepage.
              </p>
            </div>

            <button
              onClick={() => setEditingTestimonial({})}
              className="px-5 py-2.5 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] text-xs font-bold rounded-xl shadow-md flex items-center gap-2 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4 text-[#D9A400]" />
              <span>Add Candidate Feedback</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-6 shadow-xs flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="font-bold text-base text-[#0F4D25]">{t.name}</div>
                  <div className="text-xs font-semibold text-[#C99100]">{t.role}</div>
                  <p className="text-xs text-[#665F56] italic">"{t.comment}"</p>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#E3D7C8]/60">
                  <button
                    onClick={() => setEditingTestimonial(t)}
                    className="px-3 py-1.5 text-[#0F4D25] hover:bg-[#F7F2EA] rounded-lg text-xs font-bold flex items-center gap-1 border border-[#E3D7C8]"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#C99100]" />
                    <span>Edit Feedback</span>
                  </button>

                  <button
                    onClick={() => handleDeleteTestimonial(t.id)}
                    className="px-3 py-1.5 text-red-700 hover:bg-red-50 rounded-lg text-xs font-bold flex items-center gap-1 border border-red-200"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. RESUME SUBMISSIONS TAB */}
      {activeTab === 'resumes' && (
        <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 shadow-sm flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E3D7C8] pb-4">
            <div>
              <h2 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
                Candidate Resume Submissions Inbox
              </h2>
              <p className="text-xs text-[#665F56]">
                Track incoming candidate submissions, change status, and add recruiter notes.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#665F56]" />
              <input
                type="text"
                placeholder="Search candidates or ID..."
                value={resumeSearch}
                onChange={(e) => setResumeSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-[#E3D7C8] bg-[#F7F2EA]/40 focus:outline-none focus:ring-2 focus:ring-[#176B32]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#F7F2EA] text-[#0F4D25] border-b border-[#E3D7C8]">
                  <th className="p-3 font-bold">Tracking ID</th>
                  <th className="p-3 font-bold">Candidate Name</th>
                  <th className="p-3 font-bold">Target Role</th>
                  <th className="p-3 font-bold">Qualification</th>
                  <th className="p-3 font-bold">Uploaded Resume</th>
                  <th className="p-3 font-bold">Submitted Date</th>
                  <th className="p-3 font-bold">Current Status</th>
                  <th className="p-3 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3D7C8]/60">
                {resumes
                  .filter(r => 
                    r.fullName.toLowerCase().includes(resumeSearch.toLowerCase()) || 
                    r.id.toLowerCase().includes(resumeSearch.toLowerCase()) ||
                    r.targetRole.toLowerCase().includes(resumeSearch.toLowerCase())
                  )
                  .map((r) => {
                    const downloadUrl = r.resumeFileUrl || `data:text/plain;charset=utf-8,${encodeURIComponent(
                      `CAREER ADVISOR CONSULTANCY - CANDIDATE RESUME PROFILE\n` +
                      `====================================================\n\n` +
                      `Tracking ID: ${r.id}\n` +
                      `Candidate Name: ${r.fullName}\n` +
                      `Email: ${r.email}\n` +
                      `Phone: ${r.phone}\n` +
                      `City: ${r.city}\n` +
                      `Target Role: ${r.targetRole}\n` +
                      `Qualification: ${r.qualification} (${r.experienceYears})\n` +
                      `Skills: ${r.skills}\n` +
                      `LinkedIn: ${r.linkedinProfile || 'N/A'}\n` +
                      `Submitted Date: ${r.submittedAt}\n\n` +
                      `Additional Requirements:\n${r.additionalRequirements || 'None'}\n`
                    )}`;

                    return (
                      <tr key={r.id} className="hover:bg-[#F7F2EA]/30 transition-colors">
                        <td className="p-3 font-mono font-bold text-[#176B32]">{r.id}</td>
                        <td className="p-3 font-bold text-[#243127]">
                          <div>{r.fullName}</div>
                          <div className="text-[11px] font-normal text-[#665F56]">{r.email} • {r.phone}</div>
                        </td>
                        <td className="p-3 text-[#243127] font-medium">{r.targetRole}</td>
                        <td className="p-3 text-[#665F56]">{r.qualification} ({r.experienceYears})</td>
                        
                        {/* Uploaded Resume Column */}
                        <td className="p-3">
                          <a
                            href={downloadUrl}
                            download={r.resumeFileName || `${r.fullName.replace(/\s+/g, '_')}_CV.pdf`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#176B32]/10 hover:bg-[#176B32] text-[#176B32] hover:text-white font-bold text-xs border border-[#176B32]/30 transition-all shadow-2xs group"
                            title={`Download ${r.resumeFileName || 'Resume Document'}`}
                          >
                            <Download className="w-3.5 h-3.5 text-[#C99100] group-hover:text-white" />
                            <span>Download CV ({r.resumeFileSize || 'PDF'})</span>
                          </a>
                        </td>

                        <td className="p-3 text-[#665F56]">{r.submittedAt}</td>
                        <td className="p-3">
                          <select
                            value={r.status}
                            onChange={(e) => handleUpdateResumeStatus(r.id, e.target.value as any)}
                            className="px-2.5 py-1 text-xs font-bold rounded-lg border border-[#E3D7C8] bg-[#FFFDF9] text-[#0F4D25] focus:outline-none"
                          >
                            <option value="Received">Received</option>
                            <option value="Under Review">Under Review</option>
                            <option value="Editing">Editing</option>
                            <option value="Completed">Completed</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => {
                              const note = prompt('Add Recruiter Note for ' + r.fullName, r.adminNotes || '');
                              if (note !== null) {
                                handleUpdateResumeStatus(r.id, r.status, note);
                              }
                            }}
                            className="px-2.5 py-1 text-[11px] font-bold text-[#176B32] hover:bg-[#176B32]/10 rounded border border-[#176B32]/30"
                          >
                            Notes ({r.adminNotes ? '1' : '0'})
                          </button>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 7. BOOKINGS TAB */}
      {activeTab === 'bookings' && (
        <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 shadow-sm flex flex-col gap-6">
          <div className="border-b border-[#E3D7C8] pb-4">
            <h2 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
              Service & Consultation Bookings ({bookings.length})
            </h2>
            <p className="text-xs text-[#665F56]">
              Appointments requested by freshers and job seekers.
            </p>
          </div>

          {bookings.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#665F56]">No booking requests received yet.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookings.map((b) => (
                <div key={b.id} className="p-4 border border-[#E3D7C8] rounded-2xl bg-[#F7F2EA]/30 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#0F4D25]">{b.serviceName}</span>
                    <span className="text-xs font-mono font-semibold text-[#C99100]">{b.id}</span>
                  </div>
                  <div className="text-xs text-[#243127]"><strong>Client:</strong> {b.fullName} ({b.phone} | {b.email})</div>
                  <div className="text-xs text-[#665F56]">📅 Preferred Date: {b.preferredDate} at {b.preferredTime}</div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#E3D7C8]">
                    <span className="text-xs font-bold text-[#176B32]">Status: {b.status}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          updateBookingStatus(b.id, 'Confirmed');
                          setBookingsState(getServiceBookings());
                          showToast('Booking confirmed!');
                        }}
                        className="px-2.5 py-1 bg-[#176B32] text-white text-[11px] font-bold rounded"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => {
                          deleteBooking(b.id);
                          setBookingsState(getServiceBookings());
                          showToast('Booking deleted');
                        }}
                        className="px-2.5 py-1 bg-red-100 text-red-700 text-[11px] font-bold rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 8. JOB REFERRALS TAB */}
      {activeTab === 'referrals' && (
        <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 shadow-sm flex flex-col gap-6">
          <div className="border-b border-[#E3D7C8] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
                Job Referral Requests Inbox ({referrals.length})
              </h2>
              <p className="text-xs text-[#665F56]">
                Candidates seeking corporate referrals to partner companies & MNCs.
              </p>
            </div>
          </div>

          {referrals.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#665F56]">No job referral requests received yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#F7F2EA] text-[#0F4D25] border-b border-[#E3D7C8]">
                    <th className="p-3 font-bold">Ref ID</th>
                    <th className="p-3 font-bold">Candidate Info</th>
                    <th className="p-3 font-bold">Target Role & Location</th>
                    <th className="p-3 font-bold">Key Skills & Qualification</th>
                    <th className="p-3 font-bold">Submitted Date</th>
                    <th className="p-3 font-bold">Status</th>
                    <th className="p-3 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3D7C8]/60">
                  {referrals.map((r) => (
                    <tr key={r.id} className="hover:bg-[#F7F2EA]/30 transition-colors">
                      <td className="p-3 font-mono font-bold text-[#176B32]">{r.id}</td>
                      <td className="p-3 font-bold text-[#243127]">
                        <div>{r.fullName}</div>
                        <div className="text-[11px] font-normal text-[#665F56]">{r.email} • {r.phone}</div>
                      </td>
                      <td className="p-3 text-[#243127]">
                        <div className="font-semibold text-[#0F4D25]">{r.preferredRole}</div>
                        <div className="text-[11px] text-[#665F56]">📍 {r.preferredLocation}</div>
                      </td>
                      <td className="p-3 text-[#665F56]">
                        <div className="font-medium text-[#243127]">{r.qualification}</div>
                        <div className="text-[11px] text-[#176B32]">{r.skills}</div>
                      </td>
                      <td className="p-3 text-[#665F56] whitespace-nowrap">{r.submittedAt}</td>
                      <td className="p-3">
                        <select
                          value={r.status}
                          onChange={(e) => {
                            updateReferralStatus(r.id, e.target.value as any);
                            setReferralsState(getReferrals());
                            showToast(`Referral status changed to ${e.target.value}`);
                          }}
                          className="px-2.5 py-1 text-xs font-bold rounded-lg border border-[#E3D7C8] bg-[#FFFDF9] text-[#0F4D25] focus:outline-none"
                        >
                          <option value="Received">Received</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Referred">Referred</option>
                          <option value="In Touch">In Touch</option>
                        </select>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => {
                            if (confirm(`Delete referral request for ${r.fullName}?`)) {
                              deleteReferral(r.id);
                              setReferralsState(getReferrals());
                              showToast('Referral request deleted.');
                            }
                          }}
                          className="px-2.5 py-1 text-red-700 bg-red-50 hover:bg-red-100 rounded text-[11px] font-bold border border-red-200"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 9. CONTACT ENQUIRIES TAB */}
      {activeTab === 'enquiries' && (
        <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 shadow-sm flex flex-col gap-6">
          <div className="border-b border-[#E3D7C8] pb-4">
            <h2 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
              Contact Form Enquiries ({enquiries.length})
            </h2>
            <p className="text-xs text-[#665F56]">
              General questions & service inquiries submitted from the Contact page.
            </p>
          </div>

          {enquiries.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#665F56]">No contact enquiries received yet.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {enquiries.map((e) => (
                <div key={e.id} className="p-5 border border-[#E3D7C8] rounded-2xl bg-[#FFFDF9] shadow-xs flex flex-col gap-3 justify-between">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#0F4D25]">{e.fullName}</span>
                      <span className="text-xs font-mono font-semibold text-[#C99100]">{e.id}</span>
                    </div>
                    <div className="text-xs text-[#665F56]">{e.email} • {e.phone}</div>
                    <div className="text-xs font-bold text-[#176B32] bg-[#176B32]/10 px-2.5 py-1 rounded-lg w-fit border border-[#176B32]/20">
                      Service: {e.serviceRequired}
                    </div>
                    <p className="text-xs text-[#243127] bg-[#F7F2EA]/50 p-3 rounded-xl border border-[#E3D7C8]/60 italic">
                      "{e.message}"
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#E3D7C8]/60 text-xs">
                    <span className="text-[11px] text-[#665F56]">📅 {e.submittedAt}</span>
                    <div className="flex items-center gap-2">
                      <select
                        value={e.status}
                        onChange={(val) => {
                          updateEnquiryStatus(e.id, val.target.value as any);
                          setEnquiriesState(getContactEnquiries());
                          showToast(`Enquiry status updated to ${val.target.value}`);
                        }}
                        className="px-2.5 py-1 text-xs font-bold rounded-lg border border-[#E3D7C8] bg-[#FFFDF9] text-[#0F4D25]"
                      >
                        <option value="New">New</option>
                        <option value="Responded">Responded</option>
                      </select>
                      <button
                        onClick={() => {
                          if (confirm('Delete this enquiry?')) {
                            deleteEnquiry(e.id);
                            setEnquiriesState(getContactEnquiries());
                            showToast('Enquiry deleted');
                          }
                        }}
                        className="px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-700 font-bold rounded border border-red-200 text-[11px]"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* EDIT JOB MODAL */}
      {editingJob && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-6 pb-4 border-b border-[#E3D7C8] bg-[#FFFDF9] shrink-0">
              <h3 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
                {editingJob.id ? 'Edit Job Vacancy' : 'Create New Job Vacancy'}
              </h3>
              <button onClick={() => setEditingJob(null)} className="p-2 text-[#665F56] hover:bg-[#F7F2EA] rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
              <form onSubmit={handleSaveJobModal} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Company Name</label>
                  <input
                    type="text"
                    value={editingJob.companyName || ''}
                    onChange={(e) => setEditingJob({ ...editingJob, companyName: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Job Role Title</label>
                  <input
                    type="text"
                    value={editingJob.jobRole || ''}
                    onChange={(e) => setEditingJob({ ...editingJob, jobRole: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Job Category</label>
                  <select
                    value={editingJob.category || 'Freshers'}
                    onChange={(e) => setEditingJob({ ...editingJob, category: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                  >
                    <option value="Freshers">Freshers</option>
                    <option value="Experienced">Experienced</option>
                    <option value="IT Jobs">IT Jobs</option>
                    <option value="Non-IT Jobs">Non-IT Jobs</option>
                    <option value="Customer Support">Customer Support</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                    <option value="Software Development">Software Development</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Job Type</label>
                  <select
                    value={editingJob.jobType || 'Full-Time'}
                    onChange={(e) => setEditingJob({ ...editingJob, jobType: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                  >
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Location</label>
                  <input
                    type="text"
                    value={editingJob.location || ''}
                    onChange={(e) => setEditingJob({ ...editingJob, location: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Salary CTC Range</label>
                  <input
                    type="text"
                    value={editingJob.salaryRange || ''}
                    onChange={(e) => setEditingJob({ ...editingJob, salaryRange: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block font-bold text-[#0F4D25] mb-1">Job Description</label>
                  <textarea
                    rows={3}
                    value={editingJob.description || ''}
                    onChange={(e) => setEditingJob({ ...editingJob, description: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                  />
                </div>

                <div className="md:col-span-2 flex justify-end gap-2 pt-4 border-t border-[#E3D7C8]">
                  <button
                    type="button"
                    onClick={() => setEditingJob(null)}
                    className="px-4 py-2 border border-[#E3D7C8] rounded-xl font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#176B32] text-white font-bold rounded-xl shadow-md hover:bg-[#0F4D25]"
                  >
                    Save Job Opening
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* EDIT WALK-IN MODAL */}
      {editingWalkIn && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl max-w-xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-6 pb-4 border-b border-[#E3D7C8] bg-[#FFFDF9] shrink-0">
              <h3 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
                {editingWalkIn.id ? 'Edit Walk-In Drive' : 'Add Walk-In Interview'}
              </h3>
              <button onClick={() => setEditingWalkIn(null)} className="p-2 text-[#665F56] hover:bg-[#F7F2EA] rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
              <form onSubmit={handleSaveWalkInModal} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Company Name</label>
                  <input
                    type="text"
                    value={editingWalkIn.companyName || ''}
                    onChange={(e) => setEditingWalkIn({ ...editingWalkIn, companyName: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Position / Role Title</label>
                  <input
                    type="text"
                    value={editingWalkIn.position || ''}
                    onChange={(e) => setEditingWalkIn({ ...editingWalkIn, position: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Interview Date</label>
                  <input
                    type="text"
                    value={editingWalkIn.interviewDate || ''}
                    onChange={(e) => setEditingWalkIn({ ...editingWalkIn, interviewDate: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Interview Timing</label>
                  <input
                    type="text"
                    value={editingWalkIn.interviewTime || ''}
                    onChange={(e) => setEditingWalkIn({ ...editingWalkIn, interviewTime: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block font-bold text-[#0F4D25] mb-1">Venue Address</label>
                  <input
                    type="text"
                    value={editingWalkIn.venue || ''}
                    onChange={(e) => setEditingWalkIn({ ...editingWalkIn, venue: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                  />
                </div>

                <div className="md:col-span-2 flex justify-end gap-2 pt-4 border-t border-[#E3D7C8]">
                  <button
                    type="button"
                    onClick={() => setEditingWalkIn(null)}
                    className="px-4 py-2 border border-[#E3D7C8] rounded-xl font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#176B32] text-white font-bold rounded-xl shadow-md hover:bg-[#0F4D25]"
                  >
                    Save Walk-In Drive
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* EDIT COURSE MODAL */}
      {editingCourse && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-6 pb-4 border-b border-[#E3D7C8] bg-[#FFFDF9] shrink-0">
              <h3 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
                {editingCourse.id ? 'Edit Course Program' : 'Add Course Program'}
              </h3>
              <button onClick={() => setEditingCourse(null)} className="p-2 text-[#665F56] hover:bg-[#F7F2EA] rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
              <form onSubmit={handleSaveCourseModal} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="md:col-span-2">
                  <label className="block font-bold text-[#0F4D25] mb-1">Course Title</label>
                  <input
                    type="text"
                    value={editingCourse.title || ''}
                    onChange={(e) => setEditingCourse({ ...editingCourse, title: e.target.value })}
                    placeholder="e.g., Cyber Security & Ethical Hacking Fundamentals"
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Category</label>
                  <select
                    value={editingCourse.category || 'Cyber Security'}
                    onChange={(e) => setEditingCourse({ ...editingCourse, category: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                  >
                    <option value="Cyber Security">Cyber Security</option>
                    <option value="Programming">Programming</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Database & SQL">Database & SQL</option>
                    <option value="Software Development">Software Development</option>
                    <option value="Career Skills">Career Skills</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Skill Level</label>
                  <select
                    value={editingCourse.level || 'Beginner'}
                    onChange={(e) => setEditingCourse({ ...editingCourse, level: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="All Levels">All Levels</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Training Mode</label>
                  <select
                    value={editingCourse.mode || 'Hybrid'}
                    onChange={(e) => setEditingCourse({ ...editingCourse, mode: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                  >
                    <option value="Hybrid">Hybrid</option>
                    <option value="Online Live">Online Live</option>
                    <option value="Offline Classroom">Offline Classroom</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Duration & Hours</label>
                  <input
                    type="text"
                    value={editingCourse.duration || ''}
                    onChange={(e) => setEditingCourse({ ...editingCourse, duration: e.target.value })}
                    placeholder="e.g., 2.5 Months (80 Hours)"
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Status</label>
                  <select
                    value={editingCourse.status || 'Active'}
                    onChange={(e) => setEditingCourse({ ...editingCourse, status: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                  >
                    <option value="Active">Active</option>
                    <option value="Upcoming">Upcoming</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Batches & Fees Schedule Note</label>
                  <input
                    type="text"
                    value={editingCourse.feesPlaceholder || ''}
                    onChange={(e) => setEditingCourse({ ...editingCourse, feesPlaceholder: e.target.value })}
                    placeholder="e.g., Contact Institute for Customized Batch Fees"
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block font-bold text-[#0F4D25] mb-1">Course Overview / Description</label>
                  <textarea
                    rows={3}
                    value={editingCourse.description || ''}
                    onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })}
                    placeholder="Comprehensive foundational training covering networking essentials..."
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block font-bold text-[#0F4D25] mb-1">Key Modules Covered (Enter 1 topic per line)</label>
                  <textarea
                    rows={4}
                    value={Array.isArray(editingCourse.topics) ? editingCourse.topics.join('\n') : (editingCourse.topics || '')}
                    onChange={(e) => setEditingCourse({ ...editingCourse, topics: e.target.value.split('\n') })}
                    placeholder={"Networking Fundamentals & TCP/IP Protocols\nLinux Administration for Security Professionals\nOWASP Top 10 Web Vulnerabilities\nNetwork Sniffing & Log Analysis"}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8] font-mono text-xs"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block font-bold text-[#0F4D25] mb-1">Career Relevance & Target Job Roles</label>
                  <input
                    type="text"
                    value={editingCourse.careerRelevance || ''}
                    onChange={(e) => setEditingCourse({ ...editingCourse, careerRelevance: e.target.value })}
                    placeholder="Prepares you for entry-level roles such as SOC Analyst L1, Security Trainee..."
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                    required
                  />
                </div>

                <div className="md:col-span-2 flex justify-end gap-2 pt-4 border-t border-[#E3D7C8]">
                  <button
                    type="button"
                    onClick={() => setEditingCourse(null)}
                    className="px-4 py-2 border border-[#E3D7C8] rounded-xl font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#176B32] text-white font-bold rounded-xl shadow-md hover:bg-[#0F4D25]"
                  >
                    Save Course Program
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* EDIT TESTIMONIAL MODAL */}
      {editingTestimonial && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-6 pb-4 border-b border-[#E3D7C8] bg-[#FFFDF9] shrink-0">
              <h3 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
                {editingTestimonial.id ? 'Edit Review' : 'Add Candidate Feedback'}
              </h3>
              <button onClick={() => setEditingTestimonial(null)} className="p-2 text-[#665F56] hover:bg-[#F7F2EA] rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar">
              <form onSubmit={handleSaveTestimonialModal} className="flex flex-col gap-4 text-xs">
                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Candidate Name</label>
                  <input
                    type="text"
                    value={editingTestimonial.name || ''}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Role / Placement Title</label>
                  <input
                    type="text"
                    value={editingTestimonial.role || ''}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, role: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#0F4D25] mb-1">Feedback Comment</label>
                  <textarea
                    rows={3}
                    value={editingTestimonial.comment || ''}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, comment: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E3D7C8]"
                    required
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-[#E3D7C8]">
                  <button
                    type="button"
                    onClick={() => setEditingTestimonial(null)}
                    className="px-4 py-2 border border-[#E3D7C8] rounded-xl font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#176B32] text-white font-bold rounded-xl shadow-md hover:bg-[#0F4D25]"
                  >
                    Save Feedback
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
