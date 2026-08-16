import {
  ResumeSubmission,
  JobOpportunity,
  WalkInInterview,
  CourseItem,
  ServiceBooking,
  ReferralRequest,
  ContactEnquiry,
  JobApplication
} from '../types';

export const INITIAL_SERVICES = [
  {
    id: 'ats-resume',
    title: 'ATS Resume Building',
    description: 'Create professionally structured, ATS-friendly resumes designed to improve compatibility with modern recruitment filtering systems.',
    pageId: 'resume-services' as const,
    iconName: 'FileCheck'
  },
  {
    id: 'resume-guidance',
    title: 'Resume Building Guidance',
    description: 'Personalized guidance to help students and job seekers create strong resumes based on education, skills, projects, and career goals.',
    pageId: 'resume-services' as const,
    iconName: 'Edit3'
  },
  {
    id: 'interview-prep',
    title: 'Interview Preparation',
    description: 'Prepare for HR, technical, and customer-support interviews with practical questions, mock interviews, and personalized feedback.',
    pageId: 'interview-prep' as const,
    iconName: 'UserCheck'
  },
  {
    id: 'gd-prep',
    title: 'Group Discussion Preparation',
    description: 'Develop communication, confidence, leadership, active listening, and structured presentation skills required for GD rounds.',
    pageId: 'gd-prep' as const,
    iconName: 'Users'
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security Courses',
    description: 'Learn practical cybersecurity concepts, networking fundamentals, web security, and develop job-ready technical security skills.',
    pageId: 'cyber-security' as const,
    iconName: 'ShieldAlert'
  },
  {
    id: 'programming-courses',
    title: 'Programming Language Courses',
    description: 'Master Python, Java, JavaScript, C, C++, SQL, HTML/CSS, and modern web software development technologies from basics to projects.',
    pageId: 'programming-courses' as const,
    iconName: 'Code'
  },
  {
    id: 'job-referrals',
    title: 'Job Referrals',
    description: 'Connect eligible candidates with relevant job opportunities, company referrals, and direct hiring networks.',
    pageId: 'job-referrals' as const,
    iconName: 'Briefcase'
  },
  {
    id: 'job-interview-links',
    title: 'Job Interview Links',
    description: 'Access curated recruitment links, active interview schedules, and direct corporate application links.',
    pageId: 'jobs' as const,
    iconName: 'ExternalLink'
  },
  {
    id: 'walkin-interviews',
    title: 'Walk-In Interviews',
    description: 'Discover verified current walk-in interview drives for freshers and experienced professionals in major tech and business hubs.',
    pageId: 'walk-ins' as const,
    iconName: 'MapPin'
  }
];

export const INITIAL_JOBS: JobOpportunity[] = [
  {
    id: 'job-101',
    companyName: 'TechSolutions India',
    jobRole: 'Junior Python Developer',
    location: 'Bangalore, Karnataka',
    experience: '0 - 1 Years (Freshers Allowed)',
    qualification: 'B.E / B.Tech / BCA / MCA / B.Sc CS',
    jobType: 'Full-Time',
    interviewType: 'Online',
    category: 'Freshers',
    postedDate: '2026-08-08',
    deadline: '2026-08-25',
    description: 'Looking for enthusiastic entry-level Python developers with strong problem-solving skills, familiarity with Django or FastAPI, and basic SQL knowledge.',
    requirements: [
      'Core Python fundamentals & OOP concepts',
      'Basic database skills (MySQL or PostgreSQL)',
      'Git version control basics',
      'Strong logical thinking & analytical mindset'
    ],
    salaryRange: '₹3.5 LPA - ₹5.0 LPA',
    status: 'Active'
  },
  {
    id: 'job-102',
    companyName: 'CyberGuard Systems',
    jobRole: 'SOC Analyst L1 (Associate)',
    location: 'Hyderabad, Telangana',
    experience: '0 - 2 Years',
    qualification: 'B.Tech CS / IT / Cyber Security / Diploma',
    jobType: 'Full-Time',
    interviewType: 'Hybrid',
    category: 'Cybersecurity',
    postedDate: '2026-08-09',
    deadline: '2026-08-30',
    description: 'Opportunity for candidates interested in Security Operations. Monitoring SIEM alerts, fundamental network packet analysis, and log management.',
    requirements: [
      'Understanding of OSI Model, TCP/IP & Networking',
      'Knowledge of Linux basic CLI commands',
      'Basic cybersecurity concepts (Phishing, Malware, Firewalls)',
      'Good written & verbal communication skills'
    ],
    salaryRange: '₹4.0 LPA - ₹6.2 LPA',
    status: 'Active'
  },
  {
    id: 'job-103',
    companyName: 'GlobalConnect Services',
    jobRole: 'Technical Support Executive',
    location: 'Pune, Maharashtra',
    experience: '0 - 3 Years',
    qualification: 'Any Graduate / Undergraduate',
    jobType: 'Full-Time',
    interviewType: 'Walk-In',
    category: 'Customer Support',
    postedDate: '2026-08-05',
    deadline: '2026-08-20',
    description: 'Immediate openings for technical support executives handling international and domestic client queries, troubleshooting basic OS and network issues.',
    requirements: [
      'Excellent English communication skills',
      'Basic hardware & software troubleshooting',
      'Rotational shift flexibility',
      'Customer-centric approach'
    ],
    salaryRange: '₹3.0 LPA - ₹4.5 LPA',
    status: 'Active'
  },
  {
    id: 'job-104',
    companyName: 'Apex Data Labs',
    jobRole: 'Associate Java Software Engineer',
    location: 'Chennai / Remote',
    experience: '1 - 2 Years',
    qualification: 'B.E / B.Tech / MCA',
    jobType: 'Full-Time',
    interviewType: 'Online',
    category: 'Software Development',
    postedDate: '2026-08-01',
    deadline: '2026-08-22',
    description: 'Java developer with exposure to Spring Boot microservices, REST APIs, and relational databases for enterprise application development.',
    requirements: [
      'Core Java & Spring Boot hands-on project experience',
      'REST API design & JSON handling',
      'SQL query optimization',
      'Unit testing experience'
    ],
    salaryRange: '₹5.5 LPA - ₹7.5 LPA',
    status: 'Active'
  }
];

export const INITIAL_WALKINS: WalkInInterview[] = [
  {
    id: 'walkin-201',
    companyName: 'NexGen Infotech Solutions',
    position: 'Customer Support & Technical Helpdesk',
    location: 'Electronic City, Bangalore',
    interviewDate: 'August 14 - August 16, 2026',
    interviewTime: '10:00 AM to 03:00 PM',
    eligibility: 'Any Graduate (2023 / 2024 / 2025 / 2026 Passouts)',
    experience: '0 - 2 Years (Freshers Welcome)',
    salaryCtc: '₹2.8 LPA - ₹4.0 LPA + Cab & Incentives',
    venue: 'NexGen Tower, Block B, 3rd Floor, Hosur Road, Bangalore - 560100',
    requiredDocuments: [
      '2 Printed Copies of Updated Resume',
      'Government ID Proof (Aadhaar / PAN Card)',
      'Passport Size Photographs (2 Copies)',
      'Educational Certificates (10th, 12th & Degree)'
    ],
    contactDetails: 'HR Desk: hr-drives@nexgeninfo.example',
    status: 'Upcoming'
  },
  {
    id: 'walkin-202',
    companyName: 'Aegis Cyber Defense Hub',
    position: 'Trainee Security Analyst',
    location: 'Hitec City, Hyderabad',
    interviewDate: 'August 18, 2026',
    interviewTime: '09:30 AM to 02:00 PM',
    eligibility: 'B.Tech / B.Sc Computer Science / IT / Diploma in CS',
    experience: 'Freshers (Cyber Security Course Certificate Preferred)',
    salaryCtc: 'As per Industry Standards',
    venue: 'Cyber Towers, 4th Floor, Mindspace Road, Madhapur, Hyderabad',
    requiredDocuments: [
      'Updated Professional Resume',
      'Course Completion Certificates',
      'Photo ID Proof'
    ],
    contactDetails: 'Recruitment Team: careers@aegiscyber.example',
    status: 'Upcoming'
  }
];

export const INITIAL_COURSES: CourseItem[] = [
  {
    id: 'course-cyber-01',
    title: 'Cyber Security & Ethical Hacking Fundamentals',
    category: 'Cyber Security',
    description: 'Comprehensive foundational training covering networking essentials, Linux command line, vulnerability concepts, web application security, and incident detection basics.',
    level: 'Beginner',
    duration: '2.5 Months (80 Hours)',
    mode: 'Hybrid',
    topics: [
      'Networking Fundamentals & TCP/IP Protocols',
      'Linux Administration for Security Professionals',
      'OWASP Top 10 Web Vulnerabilities',
      'Network Sniffing & Wireshark Log Analysis',
      'SOC Operations & Threat Fundamentals',
      'Hands-on Lab Exercises & Case Studies'
    ],
    careerRelevance: 'Prepares you for entry-level roles such as SOC Analyst L1, Security Trainee, and Junior Network Security Engineer.',
    feesPlaceholder: 'Contact Institute for Customized Batch Fees',
    instructorPlaceholder: 'Industry Security Certified Trainer',
    status: 'Active'
  },
  {
    id: 'course-prog-01',
    title: 'Python Programming & Data Structures',
    category: 'Programming',
    description: 'Learn Python programming from scratch. Covers variables, data types, OOPs concepts, file handling, basic database connection, and algorithmic thinking.',
    level: 'Beginner',
    duration: '2 Months (60 Hours)',
    mode: 'Online Live',
    topics: [
      'Python Syntax, Control Flow & Data Structures',
      'Object-Oriented Programming (OOP) in Python',
      'Exception Handling & File Operations',
      'Database Connectivity (SQLite / MySQL)',
      'Building REST APIs with Flask / FastAPI',
      'Mini Capstone Project'
    ],
    careerRelevance: 'Ideal for aspiring Python Developers, Automation Engineers, and Data Analysts.',
    feesPlaceholder: 'Contact Institute for Custom Batch Schedule',
    instructorPlaceholder: 'Senior Software Engineering Mentor',
    status: 'Active'
  },
  {
    id: 'course-prog-02',
    title: 'Full-Stack Web Development (HTML, CSS, JS & SQL)',
    category: 'Web Development',
    description: 'Master web technology building blocks to create interactive websites, responsive layouts, client-side logic, and database-backed web applications.',
    level: 'Beginner',
    duration: '3 Months (90 Hours)',
    mode: 'Hybrid',
    topics: [
      'HTML5 Semantic Layouts & CSS3 Modern Flexbox/Grid',
      'JavaScript ES6+, DOM Manipulation & Async Programming',
      'Relational Database Design & SQL Query Writing',
      'Version Control with Git & GitHub Workflow',
      'Project Deployment & Hosting Basics'
    ],
    careerRelevance: 'Build a strong portfolio for Web Developer, Frontend Engineer, and Full-Stack Trainee roles.',
    feesPlaceholder: 'Contact Institute for Enquiry',
    instructorPlaceholder: 'Web Technology Specialist',
    status: 'Active'
  },
  {
    id: 'course-prog-03',
    title: 'Java Enterprise Development & OOPs Mastery',
    category: 'Software Development',
    description: 'Deep dive into Core Java, Object Oriented Principles, Collection Framework, Multi-threading, and basic Spring Boot fundamentals.',
    level: 'Intermediate',
    duration: '2.5 Months (75 Hours)',
    mode: 'Offline Classroom',
    topics: [
      'Core Java Basics & Data Types',
      'OOP Principles: Inheritance, Encapsulation, Polymorphism',
      'Java Collections Framework (List, Set, Map)',
      'Exception Handling & Input/Output Streams',
      'Introduction to Spring Boot & REST Services'
    ],
    careerRelevance: 'Prepares for Java Developer, Backend Associate, and IT Enterprise Software Engineer roles.',
    feesPlaceholder: 'Enquire for Batch Timings',
    instructorPlaceholder: 'Enterprise Java Architect',
    status: 'Active'
  }
];

export const INITIAL_RESUME_SUBMISSIONS: ResumeSubmission[] = [
  {
    id: 'CAC-2026-1042',
    fullName: 'Ananya Sharma',
    email: 'ananya.sharma@example.com',
    phone: '+91 98765 43210',
    education: 'B.Tech in Computer Science',
    qualification: 'Graduate (2025)',
    experienceYears: 'Fresh Graduate (0 years)',
    targetRole: 'Junior Python Developer / Full Stack Trainee',
    preferredIndustry: 'Information Technology / Software',
    skills: 'Python, SQL, HTML, CSS, JavaScript, Git',
    city: 'Bangalore',
    linkedinProfile: 'https://linkedin.com/in/example-ananya',
    additionalRequirements: 'Looking for ATS resume optimization and HR mock interview guidance.',
    resumeFileName: 'Ananya_Sharma_CV_2026.pdf',
    resumeFileType: 'application/pdf',
    resumeFileSize: '240 KB',
    submittedAt: '2026-08-10 14:30',
    status: 'Under Review',
    adminNotes: 'Candidate has strong Python basics. Recommending technical project section enhancement.'
  },
  {
    id: 'CAC-2026-1018',
    fullName: 'Rahul Verma',
    email: 'rahul.v@example.com',
    phone: '+91 91234 56789',
    education: 'BCA (Bachelor of Computer Applications)',
    qualification: 'Graduate (2024)',
    experienceYears: '1 Year Experience',
    targetRole: 'SOC Analyst / Network Administrator',
    preferredIndustry: 'Cyber Security / IT Infrastructure',
    skills: 'Linux, TCP/IP, Wireshark, Basic Python, Windows Admin',
    city: 'Hyderabad',
    additionalRequirements: 'Need GD preparation for MNC walk-in interview.',
    resumeFileName: 'Rahul_Verma_Resume.docx',
    resumeFileType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    resumeFileSize: '180 KB',
    submittedAt: '2026-08-09 11:15',
    status: 'Completed',
    adminNotes: 'ATS score improved from 58% to 89%. Delivered formatted PDF.'
  }
];

export const SAMPLE_FAQS = [
  {
    q: 'What makes an ATS Resume different from a traditional resume?',
    a: 'Applicant Tracking Systems (ATS) scan resumes for specific keywords, clean formatting, standard headings, and structured data before a human recruiter sees them. Our ATS resume building ensures your document passes automated filters seamlessly.'
  },
  {
    q: 'Who can benefit from Career Advisor Consultancy services?',
    a: 'We assist fresh graduates, students in their final year, job seekers preparing for campus/off-campus placements, professionals seeking career transitions, and candidates looking for technical upskilling in cybersecurity or programming.'
  },
  {
    q: 'How does the Resume Submission review process work?',
    a: 'Once you submit your resume on our portal, you receive a unique Reference ID (e.g. CAC-2026-XXXX). Our career team evaluates your current layout, skills alignment, and ATS compatibility, then reaches out to discuss tailored improvements.'
  },
  {
    q: 'Are job referrals guaranteed after enrolling in courses or submitting resumes?',
    a: 'We provide active referral assistance, connect eligible candidates with corporate opportunities, and share verified interview drives. However, job referrals and selections depend on individual candidate eligibility, interview performance, and employer criteria.'
  }
];
