import React, { useState } from 'react';
import { PageId, ResumeSubmission } from '../types';
import { saveResumeSubmission, findResumeById } from '../data/store';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  Sparkles, 
  Search, 
  Clock, 
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Building2,
  User,
  Phone,
  Mail,
  GraduationCap
} from 'lucide-react';

interface ResumeSubmissionPageProps {
  onNavigate: (page: PageId) => void;
}

export const ResumeSubmissionPage: React.FC<ResumeSubmissionPageProps> = ({ onNavigate }) => {
  // Form fields state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [education, setEducation] = useState('');
  const [qualification, setQualification] = useState('Graduate (2025/2026)');
  const [experienceYears, setExperienceYears] = useState('Fresh Graduate (0 years)');
  const [targetRole, setTargetRole] = useState('');
  const [preferredIndustry, setPreferredIndustry] = useState('Software / IT');
  const [skills, setSkills] = useState('');
  const [city, setCity] = useState('');
  const [linkedinProfile, setLinkedinProfile] = useState('');
  const [additionalRequirements, setAdditionalRequirements] = useState('');
  
  // File upload state
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');

  // Result state
  const [submittedRecord, setSubmittedRecord] = useState<ResumeSubmission | null>(null);

  // Status Lookup state
  const [lookupId, setLookupId] = useState('');
  const [lookupResult, setLookupResult] = useState<ResumeSubmission | null>(null);
  const [lookupError, setLookupError] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!validTypes.includes(file.type) && !file.name.match(/\.(pdf|doc|docx)$/i)) {
        setFileError('Please select a valid PDF, DOC, or DOCX document.');
        setResumeFile(null);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setFileError('File size must be under 5MB.');
        setResumeFile(null);
        return;
      }
      setFileError('');
      setResumeFile(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !targetRole || !skills) return;

    const fileName = resumeFile ? resumeFile.name : 'Uploaded_Resume.pdf';
    const fileSize = resumeFile ? `${(resumeFile.size / 1024).toFixed(0)} KB` : '210 KB';

    const processSubmission = (fileDataUrl?: string) => {
      const record = saveResumeSubmission({
        fullName,
        email,
        phone,
        education: education || qualification,
        qualification,
        experienceYears,
        targetRole,
        preferredIndustry,
        skills,
        city: city || 'Not specified',
        linkedinProfile,
        additionalRequirements,
        resumeFileName: fileName,
        resumeFileType: resumeFile?.type || 'application/pdf',
        resumeFileSize: fileSize,
        resumeFileUrl: fileDataUrl
      });

      setSubmittedRecord(record);
    };

    if (resumeFile) {
      const reader = new FileReader();
      reader.onload = () => {
        processSubmission(reader.result as string);
      };
      reader.onerror = () => {
        processSubmission();
      };
      reader.readAsDataURL(resumeFile);
    } else {
      processSubmission();
    }
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupId.trim()) return;
    const found = findResumeById(lookupId.trim());
    if (found) {
      setLookupResult(found);
      setLookupError(false);
    } else {
      setLookupResult(null);
      setLookupError(true);
    }
  };

  return (
    <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 flex flex-col gap-12">
      
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold text-[#C99100] uppercase tracking-wider">
          Official Career Portal Workflow
        </span>
        <h1 className="font-serif-heading font-extrabold text-3xl sm:text-5xl text-[#0F4D25] mt-1 mb-3">
          Submit Your Resume
        </h1>
        <p className="text-sm text-[#665F56] leading-relaxed">
          Upload your current CV to Career Advisor Consultancy. Our team evaluates ATS compatibility, skill placement, and formatting before sharing tailored guidance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Submission Form or Success View (8 Cols) */}
        <div className="lg:col-span-8">
          
          {submittedRecord ? (
            <div className="bg-[#FFFDF9] border border-[#176B32] rounded-3xl p-8 sm:p-10 shadow-lg text-center flex flex-col items-center gap-6 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 bg-[#176B32]/10 rounded-full flex items-center justify-center text-[#176B32]">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div>
                <h2 className="font-serif-heading font-extrabold text-2xl sm:text-3xl text-[#176B32]">
                  Resume Submitted Successfully!
                </h2>
                <p className="text-xs sm:text-sm text-[#665F56] mt-2 max-w-md mx-auto leading-relaxed">
                  Thank you for submitting your resume. Our career team will review your information and get back to you with detailed feedback.
                </p>
              </div>

              {/* Reference ID Box */}
              <div className="bg-[#F7F2EA] border border-[#E3D7C8] p-5 rounded-2xl w-full max-w-md text-left">
                <div className="flex items-center justify-between pb-3 border-b border-[#E3D7C8]">
                  <span className="text-xs font-semibold text-[#665F56]">Submission Reference ID:</span>
                  <span className="font-mono font-bold text-base text-[#176B32] bg-[#FFFDF9] px-3 py-1 rounded-lg border border-[#E3D7C8]">
                    {submittedRecord.id}
                  </span>
                </div>

                <div className="mt-3 flex flex-col gap-1.5 text-xs text-[#243127]">
                  <div className="flex justify-between">
                    <span className="text-[#665F56]">Candidate:</span>
                    <span className="font-semibold">{submittedRecord.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#665F56]">Target Role:</span>
                    <span className="font-semibold">{submittedRecord.targetRole}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#665F56]">Status:</span>
                    <span className="font-bold text-[#C99100]">{submittedRecord.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#665F56]">File Name:</span>
                    <span className="truncate max-w-[200px] text-[#176B32]">{submittedRecord.resumeFileName}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate('student-dashboard')}
                  className="px-6 py-3 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
                >
                  <span>Track Status in Student Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    setSubmittedRecord(null);
                    setFullName('');
                    setResumeFile(null);
                  }}
                  className="px-5 py-3 bg-[#F7F2EA] text-[#665F56] hover:text-[#243127] font-semibold text-xs rounded-xl border border-[#E3D7C8]"
                >
                  Submit Another Resume
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
              
              <div className="flex items-center gap-2 pb-3 border-b border-[#E3D7C8]">
                <FileText className="w-5 h-5 text-[#C99100]" />
                <h2 className="font-serif-heading font-bold text-lg text-[#0F4D25]">
                  Candidate & Career Details
                </h2>
              </div>

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="rahul@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    City / Current Location <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bangalore, Hyderabad, Pune"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none"
                  />
                </div>
              </div>

              {/* Qualification & Experience */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Education Degree <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. B.Tech CS, BCA, B.Sc IT, MBA"
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Passing Status / Qualification
                  </label>
                  <select
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none font-medium"
                  >
                    <option value="Graduate (2025/2026)">Graduate (2025/2026 Passout)</option>
                    <option value="Graduate (2023/2024)">Graduate (2023/2024 Passout)</option>
                    <option value="Final Year Student">Final Year Student</option>
                    <option value="Post Graduate">Post Graduate (MCA / M.Tech / MBA)</option>
                    <option value="Diploma / Under Graduate">Diploma / Undergraduate</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Experience Level
                  </label>
                  <select
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none font-medium"
                  >
                    <option value="Fresh Graduate (0 years)">Fresh Graduate (0 years)</option>
                    <option value="1 - 2 Years">1 - 2 Years Experience</option>
                    <option value="3 - 5 Years">3 - 5 Years Experience</option>
                    <option value="5+ Years">5+ Years Experience</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Target Job Role <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Python Developer, SOC Analyst, Support Exec"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none"
                  />
                </div>
              </div>

              {/* Skills & Industry */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Key Skills <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Python, SQL, Linux, Java, Communication"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Preferred Industry
                  </label>
                  <select
                    value={preferredIndustry}
                    onChange={(e) => setPreferredIndustry(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none font-medium"
                  >
                    <option value="Software / IT">Software & IT Services</option>
                    <option value="Cyber Security">Cyber Security & Infrastructure</option>
                    <option value="Customer / Tech Support">Customer & Tech Support</option>
                    <option value="Data & Analytics">Data Science & Analytics</option>
                    <option value="Non-IT / Management">Non-IT / Management</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 text-xs">
                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    LinkedIn Profile URL (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/yourprofile"
                    value={linkedinProfile}
                    onChange={(e) => setLinkedinProfile(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Additional Requirements or Specific Career Guidance
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Mention any specific companies, resume formatting needs, or interview guidance..."
                    value={additionalRequirements}
                    onChange={(e) => setAdditionalRequirements(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none resize-none"
                  ></textarea>
                </div>
              </div>

              {/* File Upload Area */}
              <div className="border-2 border-dashed border-[#E3D7C8] hover:border-[#176B32] rounded-2xl p-6 bg-[#F7F2EA]/60 text-center transition-colors">
                <div className="w-12 h-12 rounded-full bg-[#FFFDF9] flex items-center justify-center text-[#176B32] mx-auto mb-2 shadow-xs">
                  <Upload className="w-6 h-6 text-[#C99100]" />
                </div>
                
                <h3 className="font-serif-heading font-bold text-sm text-[#0F4D25]">
                  Upload Current Resume Document
                </h3>
                <p className="text-xs text-[#665F56] mt-1">
                  Upload your current resume and our career team will review it.
                </p>
                <p className="text-[11px] text-[#665F56]/80 mt-0.5">
                  Allowed formats: <span className="font-bold text-[#176B32]">PDF, DOC, DOCX</span> (Max 5MB)
                </p>

                <input
                  type="file"
                  id="resumeUploadInput"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <label
                  htmlFor="resumeUploadInput"
                  className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFFDF9] hover:bg-[#F7F2EA] text-[#176B32] font-bold text-xs rounded-xl border border-[#176B32]/30 cursor-pointer shadow-xs transition-all"
                >
                  <FileText className="w-4 h-4 text-[#C99100]" />
                  <span>{resumeFile ? resumeFile.name : 'Choose Resume File'}</span>
                </label>

                {fileError && (
                  <p className="text-xs font-semibold text-red-600 mt-2">
                    {fileError}
                  </p>
                )}

                {resumeFile && (
                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-[#176B32]/10 text-[#176B32] rounded-lg text-xs font-medium">
                    <span>Selected: {resumeFile.name} ({(resumeFile.size / 1024).toFixed(0)} KB)</span>
                  </div>
                )}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 border border-[#176B32]"
              >
                <Sparkles className="w-4 h-4 text-[#D9A400]" />
                <span>Submit Resume</span>
              </button>

            </form>
          )}

        </div>

        {/* Sidebar: Track Existing Resume Status (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-2 pb-3 border-b border-[#E3D7C8]">
              <Search className="w-5 h-5 text-[#C99100]" />
              <h2 className="font-serif-heading font-bold text-base text-[#0F4D25]">
                Track Submitted Resume
              </h2>
            </div>

            <p className="text-xs text-[#665F56] mt-3">
              Already submitted your resume? Enter your Reference ID below (e.g., <span className="font-mono text-[#176B32]">CAC-2026-1042</span>) to check review status.
            </p>

            <form onSubmit={handleLookup} className="mt-4 flex flex-col gap-3">
              <input
                type="text"
                required
                placeholder="Enter Reference ID..."
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
                className="p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl text-xs font-mono uppercase focus:ring-2 focus:ring-[#176B32] outline-none"
              />
              <button
                type="submit"
                className="py-2.5 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-xs transition-colors"
              >
                Check Submission Status
              </button>
            </form>

            {lookupError && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Reference ID not found. Please verify your ID or submit a new resume.</span>
              </div>
            )}

            {lookupResult && (
              <div className="mt-4 bg-[#F7F2EA] border border-[#E3D7C8] p-4 rounded-2xl text-xs flex flex-col gap-2">
                <div className="flex items-center justify-between pb-2 border-b border-[#E3D7C8]">
                  <span className="font-bold text-[#0F4D25]">{lookupResult.id}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-[#FFFDF9] border border-[#C99100] text-[#176B32]">
                    {lookupResult.status}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#665F56]">Candidate:</span>
                  <span className="font-semibold">{lookupResult.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#665F56]">Role:</span>
                  <span className="font-semibold">{lookupResult.targetRole}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#665F56]">Submitted On:</span>
                  <span>{lookupResult.submittedAt}</span>
                </div>

                {lookupResult.adminNotes && (
                  <div className="mt-2 pt-2 border-t border-[#E3D7C8] text-[11px] bg-[#FFFDF9] p-2 rounded-lg text-[#243127]">
                    <span className="font-bold text-[#176B32]">Team Feedback: </span>
                    {lookupResult.adminNotes}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick Guidance Box */}
          <div className="bg-[#176B32] text-[#FFFDF9] rounded-3xl p-6 border border-[#C99100]">
            <h3 className="font-serif-heading font-bold text-base text-[#FFFDF9] mb-2">
              Why Submit Your Resume?
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs text-[#F7F2EA]/90">
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D9A400] shrink-0 mt-0.5" />
                <span>Detailed ATS score check & layout optimization recommendations.</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D9A400] shrink-0 mt-0.5" />
                <span>Keyword alignment tailored to your specific target domain.</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D9A400] shrink-0 mt-0.5" />
                <span>Free initial profile review by Career Advisor Consultancy team.</span>
              </li>
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
};
