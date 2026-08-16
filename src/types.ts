export type PageId = 
  | 'home'
  | 'about'
  | 'services'
  | 'resume-services'
  | 'interview-prep'
  | 'gd-prep'
  | 'cyber-security'
  | 'programming-courses'
  | 'courses'
  | 'job-referrals'
  | 'jobs'
  | 'walk-ins'
  | 'submit-resume'
  | 'contact'
  | 'book-service'
  | 'student-dashboard'
  | 'admin-login'
  | 'admin-dashboard';

export type ResumeStatus = 'Received' | 'Under Review' | 'Editing' | 'Completed' | 'Delivered';

export interface ResumeSubmission {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  education: string;
  qualification: string;
  experienceYears: string;
  targetRole: string;
  preferredIndustry: string;
  skills: string;
  city: string;
  linkedinProfile?: string;
  additionalRequirements?: string;
  resumeFileName: string;
  resumeFileType?: string;
  resumeFileSize?: string;
  resumeFileUrl?: string;
  submittedAt: string;
  status: ResumeStatus;
  adminNotes?: string;
}

export interface JobOpportunity {
  id: string;
  companyName: string;
  jobRole: string;
  location: string;
  experience: string;
  qualification: string;
  jobType: 'Full-Time' | 'Part-Time' | 'Contract' | 'Internship';
  interviewType: 'Online' | 'Walk-In' | 'Telephonic' | 'Hybrid';
  category: 'Freshers' | 'Experienced' | 'IT Jobs' | 'Non-IT Jobs' | 'Customer Support' | 'Cybersecurity' | 'Software Development';
  postedDate: string;
  deadline: string;
  description: string;
  requirements: string[];
  salaryRange?: string;
  applyUrl?: string;
  status: 'Active' | 'Closed';
}

export interface WalkInInterview {
  id: string;
  companyName: string;
  position: string;
  location: string;
  interviewDate: string;
  interviewTime: string;
  eligibility: string;
  experience: string;
  salaryCtc?: string;
  venue: string;
  requiredDocuments: string[];
  contactDetails?: string;
  status: 'Upcoming' | 'Completed';
}

export interface CourseItem {
  id: string;
  title: string;
  category: 'Cyber Security' | 'Programming' | 'Web Development' | 'Database & SQL' | 'Software Development' | 'Career Skills';
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  duration: string;
  mode: 'Online Live' | 'Offline Classroom' | 'Hybrid';
  topics: string[];
  careerRelevance: string;
  feesPlaceholder?: string;
  instructorPlaceholder?: string;
  status: 'Active' | 'Upcoming';
}

export interface ServiceBooking {
  id: string;
  serviceName: string;
  preferredDate: string;
  preferredTime: string;
  fullName: string;
  phone: string;
  email: string;
  additionalRequirements?: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
  submittedAt: string;
}

export interface ReferralRequest {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  qualification: string;
  skills: string;
  experience: string;
  preferredRole: string;
  preferredLocation: string;
  resumeFileName?: string;
  submittedAt: string;
  status: 'Received' | 'Under Review' | 'Referred' | 'In Touch';
}

export interface ContactEnquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  message: string;
  submittedAt: string;
  status: 'New' | 'Responded';
}

export interface SiteSettings {
  heroBadge: string;
  heroHeadline: string;
  heroTagline: string;
  contactEmail: string;
  contactPhone: string;
  officeAddress: string;
  announcementBanner: string;
  whatsappNumber: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobRole: string;
  companyName: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  appliedAt: string;
  status: 'Applied' | 'Shortlisted' | 'Under Review';
}
