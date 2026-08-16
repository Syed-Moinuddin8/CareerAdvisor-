import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { sendEmailNotification } from '../utils/emailNotifier';
import {
  ResumeSubmission,
  JobOpportunity,
  WalkInInterview,
  CourseItem,
  ServiceBooking,
  ReferralRequest,
  ContactEnquiry,
  JobApplication,
  SiteSettings
} from '../types';
import {
  INITIAL_JOBS,
  INITIAL_WALKINS,
  INITIAL_COURSES,
  INITIAL_RESUME_SUBMISSIONS
} from './initialData';

// Table names for Supabase
const TABLES = {
  RESUMES: 'resume_submissions',
  JOBS: 'job_opportunities',
  WALKINS: 'walkin_interviews',
  COURSES: 'courses',
  BOOKINGS: 'service_bookings',
  REFERRALS: 'referral_requests',
  ENQUIRIES: 'contact_enquiries',
  APPLICATIONS: 'job_applications',
  TESTIMONIALS: 'testimonials',
  SITE_SETTINGS: 'site_settings'
};

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  heroBadge: 'Career Development & Placement Assistance',
  heroHeadline: 'Your Career Starts With the Right Guidance.',
  heroTagline: 'From professional resumes and interview preparation to skill development and job opportunities — Career Advisor Consultancy helps students, freshers, and job seekers take the next confident step toward getting hired.',
  contactEmail: 'careeradvisor.blr@gmail.com',
  contactPhone: '+91 98765 43210',
  officeAddress: 'Plot #42, Tech Park Avenue, Hitec City, Hyderabad, Telangana 500081',
  announcementBanner: 'Placement Drive Active for 2024-2026 Batches — Submit Your Resume Today!',
  whatsappNumber: '919876543210'
};

export const INITIAL_REFERRALS: ReferralRequest[] = [
  {
    id: 'REF-8042',
    fullName: 'Ananya Sharma',
    email: 'ananya.s@gmail.com',
    phone: '+91 98490 12345',
    qualification: 'B.Tech CSE (2025 Passout)',
    skills: 'Java, Spring Boot, MySQL, HTML/CSS',
    experience: 'Fresher (0 Years)',
    preferredRole: 'Java Software Engineer / Junior Developer',
    preferredLocation: 'Hyderabad / Bangalore',
    submittedAt: '2026-08-10 14:30',
    status: 'Received'
  },
  {
    id: 'REF-7193',
    fullName: 'Kiran Kumar Varma',
    email: 'kiran.varma@yahoo.com',
    phone: '+91 97012 88990',
    qualification: 'MCA (2024 Passout)',
    skills: 'Python, Django, React, REST APIs',
    experience: '1 Year (Internship)',
    preferredRole: 'Full Stack Python Developer',
    preferredLocation: 'Hyderabad, Hitec City',
    submittedAt: '2026-08-11 10:15',
    status: 'Under Review'
  }
];

export const INITIAL_ENQUIRIES: ContactEnquiry[] = [
  {
    id: 'ENQ-5521',
    fullName: 'Rahul Deshmukh',
    email: 'rahul.deshmukh@outlook.com',
    phone: '+91 91212 34567',
    serviceRequired: 'Resume Writing & Optimization',
    message: 'Need help formatting my ATS resume for MNC campus placement drives.',
    submittedAt: '2026-08-11 16:45',
    status: 'New'
  },
  {
    id: 'ENQ-4389',
    fullName: 'Pooja Reddy',
    email: 'pooja.reddy@gmail.com',
    phone: '+91 99898 76543',
    serviceRequired: 'Interview Preparation & Mock Interviews',
    message: 'Looking for 1-on-1 mock technical interview coaching for Java developer role.',
    submittedAt: '2026-08-12 09:20',
    status: 'Responded'
  }
];

export const INITIAL_BOOKINGS: ServiceBooking[] = [
  {
    id: 'SRV-3102',
    serviceName: '1-on-1 Career Guidance & Counseling',
    fullName: 'Siddharth Rao',
    email: 'siddharth.rao@gmail.com',
    phone: '+91 96520 11223',
    preferredDate: '2026-08-18',
    preferredTime: '11:00 AM',
    additionalRequirements: 'Seeking clarity on transition from non-IT background to Software QA.',
    status: 'Pending',
    submittedAt: '2026-08-12 11:30'
  }
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  comment: string;
  isPlaceholder?: boolean;
}

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Priya N.',
    role: 'Junior Python Developer placed at TechSolutions',
    comment: 'The ATS resume restructuring and technical mock interview at Career Advisor Consultancy gave me immense confidence before my final placement drive.',
    isPlaceholder: false
  },
  {
    id: 't-2',
    name: 'Mohit S.',
    role: 'Cyber Security Student',
    comment: 'Practical Linux and networking modules in the cybersecurity course were structured around real-world scenarios rather than pure theory.',
    isPlaceholder: false
  },
  {
    id: 't-3',
    name: 'Sample Student Feedback (Editable)',
    role: 'Job Seeker / Candidate',
    comment: 'Student testimonial content will appear here. Admin can add real feedback upon career service completion.',
    isPlaceholder: true
  }
];

// In-Memory Storage Cache (No localStorage used)
const memoryCache = {
  resumes: [...INITIAL_RESUME_SUBMISSIONS] as ResumeSubmission[],
  jobs: [...INITIAL_JOBS] as JobOpportunity[],
  walkins: [...INITIAL_WALKINS] as WalkInInterview[],
  courses: [...INITIAL_COURSES] as CourseItem[],
  bookings: [...INITIAL_BOOKINGS] as ServiceBooking[],
  referrals: [...INITIAL_REFERRALS] as ReferralRequest[],
  enquiries: [...INITIAL_ENQUIRIES] as ContactEnquiry[],
  applications: [] as JobApplication[],
  testimonials: [...INITIAL_TESTIMONIALS] as TestimonialItem[],
  siteSettings: { ...INITIAL_SITE_SETTINGS } as SiteSettings
};

// Helper to merge Supabase items with initial data & auto-seed missing initial records
function mergeAndSeed<T extends { id: string }>(tableName: string, supabaseData: T[] | null, initialData: T[]): T[] {
  if (!supabaseData || supabaseData.length === 0) {
    if (isSupabaseConfigured() && initialData.length > 0) {
      supabase.from(tableName).insert(initialData).then(({ error }) => {
        if (error) console.warn(`Auto-seed ${tableName} notice:`, error.message || error);
      });
    }
    return [...initialData];
  }

  const existingIds = new Set(supabaseData.map(item => item.id));
  const missingInitial = initialData.filter(item => !existingIds.has(item.id));

  if (missingInitial.length > 0 && isSupabaseConfigured()) {
    supabase.from(tableName).insert(missingInitial).then(({ error }) => {
      if (error) console.warn(`Auto-seed missing ${tableName} notice:`, error.message || error);
    });
  }

  return [...supabaseData, ...missingInitial];
}

// Fetch directly from Supabase to keep in-memory cache fresh & complete
export async function refreshFromSupabase() {
  if (!isSupabaseConfigured()) return;

  try {
    const { data: resumes } = await supabase.from(TABLES.RESUMES).select('*').order('submittedAt', { ascending: false });
    memoryCache.resumes = mergeAndSeed(TABLES.RESUMES, resumes, INITIAL_RESUME_SUBMISSIONS);

    const { data: jobs } = await supabase.from(TABLES.JOBS).select('*').order('postedDate', { ascending: false });
    memoryCache.jobs = mergeAndSeed(TABLES.JOBS, jobs, INITIAL_JOBS);

    const { data: walkins } = await supabase.from(TABLES.WALKINS).select('*');
    memoryCache.walkins = mergeAndSeed(TABLES.WALKINS, walkins, INITIAL_WALKINS);

    const { data: courses } = await supabase.from(TABLES.COURSES).select('*');
    memoryCache.courses = mergeAndSeed(TABLES.COURSES, courses, INITIAL_COURSES);

    const { data: bookings } = await supabase.from(TABLES.BOOKINGS).select('*');
    memoryCache.bookings = mergeAndSeed(TABLES.BOOKINGS, bookings, INITIAL_BOOKINGS);

    const { data: referrals } = await supabase.from(TABLES.REFERRALS).select('*');
    memoryCache.referrals = mergeAndSeed(TABLES.REFERRALS, referrals, INITIAL_REFERRALS);

    const { data: enquiries } = await supabase.from(TABLES.ENQUIRIES).select('*');
    memoryCache.enquiries = mergeAndSeed(TABLES.ENQUIRIES, enquiries, INITIAL_ENQUIRIES);

    const { data: applications } = await supabase.from(TABLES.APPLICATIONS).select('*');
    if (applications && applications.length > 0) memoryCache.applications = applications;

    const { data: testimonials } = await supabase.from(TABLES.TESTIMONIALS).select('*');
    memoryCache.testimonials = mergeAndSeed(TABLES.TESTIMONIALS, testimonials, INITIAL_TESTIMONIALS);

    const { data: settings } = await supabase.from(TABLES.SITE_SETTINGS).select('*').limit(1);
    if (settings && settings.length > 0 && settings[0].heroHeadline) {
      memoryCache.siteSettings = settings[0];
    } else if (isSupabaseConfigured()) {
      supabase.from(TABLES.SITE_SETTINGS).insert([INITIAL_SITE_SETTINGS]);
    }
  } catch (err) {
    console.warn('Supabase sync notice:', err);
  }
}

// Clear all legacy localStorage keys and fetch fresh Supabase data on load
if (typeof window !== 'undefined') {
  const keysToClear = [
    'cac_resume_submissions_v1',
    'cac_job_opportunities_v1',
    'cac_walkin_interviews_v1',
    'cac_courses_v1',
    'cac_service_bookings_v1',
    'cac_referral_requests_v1',
    'cac_contact_enquiries_v1',
    'cac_job_applications_v1',
    'cac_testimonials_v1',
    'cac_site_settings_v1'
  ];
  keysToClear.forEach(k => {
    try { localStorage.removeItem(k); } catch {}
  });

  refreshFromSupabase();
}

// Helper to push updates to Supabase
async function pushToSupabase(table: string, action: 'insert' | 'update' | 'delete' | 'upsert', payload: any, matchCol = 'id') {
  if (!isSupabaseConfigured()) return;
  try {
    if (action === 'insert') {
      const { error } = await supabase.from(table).insert([payload]);
      if (error) console.warn(`Supabase push notice (${table}):`, error.message || error);
    } else if (action === 'upsert') {
      const { error } = await supabase.from(table).upsert([payload]);
      if (error) console.warn(`Supabase push notice (${table}):`, error.message || error);
    } else if (action === 'update') {
      const { id, ...rest } = payload;
      const { error } = await supabase.from(table).update(rest).eq(matchCol, id);
      if (error) console.warn(`Supabase push notice (${table}):`, error.message || error);
    } else if (action === 'delete') {
      const { error } = await supabase.from(table).delete().eq(matchCol, payload);
      if (error) console.warn(`Supabase push notice (${table}):`, error.message || error);
    }
  } catch (err) {
    console.warn(`Supabase push error (${table}):`, err);
  }
}

// ============================================================================
// RESUME SUBMISSIONS
// ============================================================================
export function getResumes(): ResumeSubmission[] {
  return memoryCache.resumes;
}

export function saveResumeSubmission(submission: Omit<ResumeSubmission, 'id' | 'submittedAt' | 'status'>): ResumeSubmission {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const newId = `CAC-2026-${randomNum}`;
  const now = new Date().toISOString().replace('T', ' ').substring(0, 16);

  const fullRecord: ResumeSubmission = {
    ...submission,
    id: newId,
    submittedAt: now,
    status: 'Received'
  };

  memoryCache.resumes = [fullRecord, ...memoryCache.resumes];
  pushToSupabase(TABLES.RESUMES, 'insert', fullRecord);

  // Email Alert to careeradvisor.blr@gmail.com
  sendEmailNotification('Resume Submission', {
    'Tracking ID': fullRecord.id,
    'Candidate Name': fullRecord.fullName,
    'Email Address': fullRecord.email,
    'Phone Number': fullRecord.phone,
    'Target Role': fullRecord.targetRole,
    'Qualification': fullRecord.qualification,
    'Experience': fullRecord.experienceYears,
    'City / Location': fullRecord.city,
    'Skills': fullRecord.skills,
    'Resume File': fullRecord.resumeFileName,
    'Additional Requirements': fullRecord.additionalRequirements || 'N/A'
  });

  return fullRecord;
}

export function updateResumeStatus(id: string, status: ResumeSubmission['status'], adminNotes?: string): void {
  memoryCache.resumes = memoryCache.resumes.map(item => {
    if (item.id === id) {
      return { ...item, status, adminNotes: adminNotes !== undefined ? adminNotes : item.adminNotes };
    }
    return item;
  });
  pushToSupabase(TABLES.RESUMES, 'update', { id, status, adminNotes });
}

export function findResumeById(id: string): ResumeSubmission | undefined {
  return memoryCache.resumes.find(item => item.id.trim().toUpperCase() === id.trim().toUpperCase());
}

// ============================================================================
// JOBS
// ============================================================================
export function getJobs(): JobOpportunity[] {
  return memoryCache.jobs;
}

export function saveJob(job: Omit<JobOpportunity, 'id' | 'postedDate'> & { id?: string }): JobOpportunity {
  const now = new Date().toISOString().substring(0, 10);
  if (job.id) {
    memoryCache.jobs = memoryCache.jobs.map(j => j.id === job.id ? { ...j, ...job, postedDate: j.postedDate } : j);
    const updatedJob = memoryCache.jobs.find(j => j.id === job.id)!;
    pushToSupabase(TABLES.JOBS, 'update', updatedJob);
    return updatedJob;
  } else {
    const newId = `job-${Date.now()}`;
    const newRecord: JobOpportunity = {
      ...job,
      id: newId,
      postedDate: now
    };
    memoryCache.jobs = [newRecord, ...memoryCache.jobs];
    pushToSupabase(TABLES.JOBS, 'insert', newRecord);
    return newRecord;
  }
}

export function deleteJob(id: string): void {
  memoryCache.jobs = memoryCache.jobs.filter(j => j.id !== id);
  pushToSupabase(TABLES.JOBS, 'delete', id);
}

// ============================================================================
// WALKINS
// ============================================================================
export function getWalkIns(): WalkInInterview[] {
  return memoryCache.walkins;
}

export function saveWalkIn(walkin: Omit<WalkInInterview, 'id'> & { id?: string }): WalkInInterview {
  if (walkin.id) {
    memoryCache.walkins = memoryCache.walkins.map(w => w.id === walkin.id ? { ...w, ...walkin } : w);
    pushToSupabase(TABLES.WALKINS, 'update', walkin);
    return walkin as WalkInInterview;
  } else {
    const newId = `walkin-${Date.now()}`;
    const newRecord: WalkInInterview = {
      ...walkin,
      id: newId
    };
    memoryCache.walkins = [newRecord, ...memoryCache.walkins];
    pushToSupabase(TABLES.WALKINS, 'insert', newRecord);
    return newRecord;
  }
}

export function deleteWalkIn(id: string): void {
  memoryCache.walkins = memoryCache.walkins.filter(w => w.id !== id);
  pushToSupabase(TABLES.WALKINS, 'delete', id);
}

// ============================================================================
// COURSES
// ============================================================================
export function getCourses(): CourseItem[] {
  return memoryCache.courses;
}

export function saveCourse(course: Omit<CourseItem, 'id'> & { id?: string }): CourseItem {
  if (course.id) {
    memoryCache.courses = memoryCache.courses.map(c => c.id === course.id ? { ...c, ...course } : c);
    pushToSupabase(TABLES.COURSES, 'update', course);
    return course as CourseItem;
  } else {
    const newId = `course-${Date.now()}`;
    const newRecord: CourseItem = {
      ...course,
      id: newId
    };
    memoryCache.courses = [newRecord, ...memoryCache.courses];
    pushToSupabase(TABLES.COURSES, 'insert', newRecord);
    return newRecord;
  }
}

export function deleteCourse(id: string): void {
  memoryCache.courses = memoryCache.courses.filter(c => c.id !== id);
  pushToSupabase(TABLES.COURSES, 'delete', id);
}

// ============================================================================
// SERVICE BOOKINGS
// ============================================================================
export function getServiceBookings(): ServiceBooking[] {
  return memoryCache.bookings;
}

export function saveServiceBooking(booking: Omit<ServiceBooking, 'id' | 'submittedAt' | 'status'>): ServiceBooking {
  const newId = `SRV-${Math.floor(1000 + Math.random() * 9000)}`;
  const now = new Date().toISOString().replace('T', ' ').substring(0, 16);
  const newRecord: ServiceBooking = {
    ...booking,
    id: newId,
    submittedAt: now,
    status: 'Pending'
  };
  memoryCache.bookings = [newRecord, ...memoryCache.bookings];
  pushToSupabase(TABLES.BOOKINGS, 'insert', newRecord);

  // Email Alert to careeradvisor.blr@gmail.com
  sendEmailNotification('1-on-1 Service Booking', {
    'Booking ID': newRecord.id,
    'Requested Service': newRecord.serviceName,
    'Client Name': newRecord.fullName,
    'Phone Number': newRecord.phone,
    'Email Address': newRecord.email,
    'Preferred Date': newRecord.preferredDate,
    'Preferred Slot': newRecord.preferredTime,
    'Specific Requirements': newRecord.additionalRequirements || 'N/A'
  });

  return newRecord;
}

export function updateBookingStatus(id: string, status: ServiceBooking['status']): void {
  memoryCache.bookings = memoryCache.bookings.map(b => b.id === id ? { ...b, status } : b);
  pushToSupabase(TABLES.BOOKINGS, 'update', { id, status });
}

export function deleteBooking(id: string): void {
  memoryCache.bookings = memoryCache.bookings.filter(b => b.id !== id);
  pushToSupabase(TABLES.BOOKINGS, 'delete', id);
}

// ============================================================================
// REFERRALS
// ============================================================================
export function getReferrals(): ReferralRequest[] {
  return memoryCache.referrals;
}

export function saveReferralRequest(ref: Omit<ReferralRequest, 'id' | 'submittedAt' | 'status'>): ReferralRequest {
  const newId = `REF-${Math.floor(1000 + Math.random() * 9000)}`;
  const now = new Date().toISOString().replace('T', ' ').substring(0, 16);
  const newRecord: ReferralRequest = {
    ...ref,
    id: newId,
    submittedAt: now,
    status: 'Received'
  };
  memoryCache.referrals = [newRecord, ...memoryCache.referrals];
  pushToSupabase(TABLES.REFERRALS, 'insert', newRecord);

  // Email Alert to careeradvisor.blr@gmail.com
  sendEmailNotification('Job Referral Request', {
    'Referral ID': newRecord.id,
    'Candidate Name': newRecord.fullName,
    'Email Address': newRecord.email,
    'Phone Number': newRecord.phone,
    'Qualification': newRecord.qualification,
    'Skills': newRecord.skills,
    'Experience': newRecord.experience,
    'Preferred Role': newRecord.preferredRole,
    'Preferred Location': newRecord.preferredLocation
  });

  return newRecord;
}

export function updateReferralStatus(id: string, status: ReferralRequest['status']): void {
  memoryCache.referrals = memoryCache.referrals.map(r => r.id === id ? { ...r, status } : r);
  pushToSupabase(TABLES.REFERRALS, 'update', { id, status });
}

export function deleteReferral(id: string): void {
  memoryCache.referrals = memoryCache.referrals.filter(r => r.id !== id);
  pushToSupabase(TABLES.REFERRALS, 'delete', id);
}

// ============================================================================
// CONTACT ENQUIRIES
// ============================================================================
export function getContactEnquiries(): ContactEnquiry[] {
  return memoryCache.enquiries;
}

export function saveContactEnquiry(enquiry: Omit<ContactEnquiry, 'id' | 'submittedAt' | 'status'>): ContactEnquiry {
  const newId = `ENQ-${Math.floor(1000 + Math.random() * 9000)}`;
  const now = new Date().toISOString().replace('T', ' ').substring(0, 16);
  const newRecord: ContactEnquiry = {
    ...enquiry,
    id: newId,
    submittedAt: now,
    status: 'New'
  };
  memoryCache.enquiries = [newRecord, ...memoryCache.enquiries];
  pushToSupabase(TABLES.ENQUIRIES, 'insert', newRecord);

  // Email Alert to careeradvisor.blr@gmail.com
  sendEmailNotification('Contact Form Enquiry', {
    'Enquiry ID': newRecord.id,
    'User Name': newRecord.fullName,
    'Email Address': newRecord.email,
    'Phone Number': newRecord.phone,
    'Service Required': newRecord.serviceRequired,
    'Message Detail': newRecord.message
  });

  return newRecord;
}

export function updateEnquiryStatus(id: string, status: ContactEnquiry['status']): void {
  memoryCache.enquiries = memoryCache.enquiries.map(e => e.id === id ? { ...e, status } : e);
  pushToSupabase(TABLES.ENQUIRIES, 'update', { id, status });
}

export function deleteEnquiry(id: string): void {
  memoryCache.enquiries = memoryCache.enquiries.filter(e => e.id !== id);
  pushToSupabase(TABLES.ENQUIRIES, 'delete', id);
}

// ============================================================================
// JOB APPLICATIONS
// ============================================================================
export function getApplications(): JobApplication[] {
  return memoryCache.applications;
}

export function saveJobApplication(app: Omit<JobApplication, 'id' | 'appliedAt' | 'status'>): JobApplication {
  const newId = `APP-${Math.floor(1000 + Math.random() * 9000)}`;
  const now = new Date().toISOString().replace('T', ' ').substring(0, 16);
  const newRecord: JobApplication = {
    ...app,
    id: newId,
    appliedAt: now,
    status: 'Applied'
  };
  memoryCache.applications = [newRecord, ...memoryCache.applications];
  pushToSupabase(TABLES.APPLICATIONS, 'insert', newRecord);

  // Email Alert to careeradvisor.blr@gmail.com
  sendEmailNotification('Direct Job Application', {
    'Application ID': newRecord.id,
    'Job Role': newRecord.jobRole,
    'Company': newRecord.companyName,
    'Applicant Name': newRecord.applicantName,
    'Email Address': newRecord.applicantEmail,
    'Phone Number': newRecord.applicantPhone
  });

  return newRecord;
}

export function updateApplicationStatus(id: string, status: JobApplication['status']): void {
  memoryCache.applications = memoryCache.applications.map(a => a.id === id ? { ...a, status } : a);
  pushToSupabase(TABLES.APPLICATIONS, 'update', { id, status });
}

// ============================================================================
// ADMIN SESSION
// ============================================================================
export function isAdminLoggedIn(): boolean {
  try {
    return sessionStorage.getItem('cac_admin_session_v1') === 'true';
  } catch {
    return false;
  }
}

export function setAdminLoggedIn(status: boolean): void {
  try {
    sessionStorage.setItem('cac_admin_session_v1', String(status));
  } catch (err) {
    console.error('Session write error', err);
  }
}

// ============================================================================
// TESTIMONIALS
// ============================================================================
export function getTestimonials(): TestimonialItem[] {
  return memoryCache.testimonials;
}

export function saveTestimonials(list: TestimonialItem[]): void {
  memoryCache.testimonials = list;
  if (isSupabaseConfigured()) {
    setTimeout(async () => {
      try {
        await supabase.from(TABLES.TESTIMONIALS).delete().neq('id', '');
        if (list.length > 0) {
          await supabase.from(TABLES.TESTIMONIALS).insert(list);
        }
      } catch (err) {
        console.warn('Supabase testimonials push error:', err);
      }
    }, 0);
  }
}

// ============================================================================
// SITE SETTINGS
// ============================================================================
export function getSiteSettings(): SiteSettings {
  return memoryCache.siteSettings;
}

export function saveSiteSettings(settings: SiteSettings): void {
  memoryCache.siteSettings = settings;
  if (isSupabaseConfigured()) {
    setTimeout(async () => {
      try {
        const { data: existing } = await supabase.from(TABLES.SITE_SETTINGS).select('id').limit(1);
        if (existing && existing.length > 0) {
          await supabase.from(TABLES.SITE_SETTINGS).update(settings).eq('id', existing[0].id);
        } else {
          await supabase.from(TABLES.SITE_SETTINGS).insert([settings]);
        }
      } catch (err) {
        console.warn('Supabase site settings push error:', err);
      }
    }, 0);
  }
}
