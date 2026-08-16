import React, { useState } from 'react';
import { PageId, JobOpportunity } from '../types';
import { getJobs, saveJobApplication } from '../data/store';
import { 
  Briefcase, 
  Search, 
  MapPin, 
  Calendar, 
  Building, 
  CheckCircle, 
  Filter, 
  X, 
  Clock, 
  ExternalLink,
  Sparkles
} from 'lucide-react';

interface JobsPageProps {
  onNavigate: (page: PageId) => void;
}

export const JobsPage: React.FC<JobsPageProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedJob, setSelectedJob] = useState<JobOpportunity | null>(null);

  // Application Modal state
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  const jobs = getJobs();

  const categories = [
    'All',
    'Freshers',
    'Experienced',
    'IT Jobs',
    'Non-IT Jobs',
    'Customer Support',
    'Software Development',
    'Cybersecurity'
  ];

  const filteredJobs = jobs.filter((job) => {
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    const matchesSearch = 
      job.jobRole.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob || !applicantName || !applicantEmail || !applicantPhone) return;

    saveJobApplication({
      jobId: selectedJob.id,
      jobRole: selectedJob.jobRole,
      companyName: selectedJob.companyName,
      applicantName,
      applicantEmail,
      applicantPhone
    });

    setAppliedSuccess(true);
  };

  return (
    <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 flex flex-col gap-10">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold text-[#C99100] uppercase tracking-wider">
          Curated Recruitment Openings
        </span>
        <h1 className="font-serif-heading font-extrabold text-3xl sm:text-5xl text-[#0F4D25] mt-1 mb-3">
          Job Opportunities Portal
        </h1>
        <p className="text-sm text-[#665F56] leading-relaxed">
          Explore current job openings and interview drives shared by employers and hiring partners with Career Advisor Consultancy.
        </p>
      </div>

      {/* Search Bar & Filters */}
      <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-4 sm:p-6 shadow-xs flex flex-col gap-4">
        
        {/* Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-[#C99100] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by job role, company name, skill, or city (e.g. Python, Bangalore)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-[#176B32] outline-none font-medium"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E3D7C8]/60">
          <span className="text-xs font-bold text-[#176B32] mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-[#C99100]" />
            <span>Categories:</span>
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                selectedCategory === cat
                  ? 'bg-[#176B32] text-[#FFFDF9] border-[#176B32]'
                  : 'bg-[#F7F2EA] text-[#665F56] border-[#E3D7C8] hover:bg-[#E3D7C8]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Job Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.length === 0 ? (
          <div className="lg:col-span-3 text-center py-12 bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-8">
            <p className="text-sm font-semibold text-[#665F56]">
              No job listings match your current search criteria.
            </p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
              className="mt-3 px-4 py-2 bg-[#176B32] text-[#FFFDF9] text-xs font-bold rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 sm:p-8 card-hover flex flex-col justify-between shadow-xs"
            >
              <div>
                {/* Company & Role Header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-[10px] font-bold text-[#C99100] uppercase tracking-wider bg-[#F7F2EA] px-2.5 py-1 rounded-md border border-[#E3D7C8]">
                      {job.category}
                    </span>
                    <h2 className="font-serif-heading font-bold text-xl text-[#0F4D25] mt-2">
                      {job.jobRole}
                    </h2>
                    <p className="text-xs font-bold text-[#176B32] flex items-center gap-1 mt-0.5">
                      <Building className="w-3.5 h-3.5 text-[#C99100]" />
                      <span>{job.companyName}</span>
                    </p>
                  </div>

                  <span className="text-[11px] font-bold text-[#FFFDF9] bg-[#176B32] px-2.5 py-1 rounded-lg shrink-0">
                    {job.jobType}
                  </span>
                </div>

                {/* Details Badges */}
                <div className="grid grid-cols-2 gap-2 my-4 text-xs text-[#665F56]">
                  <div className="flex items-center gap-1.5 bg-[#F7F2EA] p-2 rounded-xl">
                    <MapPin className="w-3.5 h-3.5 text-[#C99100] shrink-0" />
                    <span className="truncate">{job.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#F7F2EA] p-2 rounded-xl">
                    <Briefcase className="w-3.5 h-3.5 text-[#C99100] shrink-0" />
                    <span className="truncate">{job.experience}</span>
                  </div>
                </div>

                <p className="text-xs text-[#665F56] line-clamp-3 leading-relaxed mb-4">
                  {job.description}
                </p>

                {/* Salary & Qualification */}
                <div className="text-xs text-[#243127] flex justify-between py-2 border-t border-[#E3D7C8]/60">
                  <span><strong>Salary:</strong> {job.salaryRange || 'As per industry standard'}</span>
                  <span><strong>Interview:</strong> {job.interviewType}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#E3D7C8]/60 flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedJob(job)}
                  className="text-xs font-bold text-[#176B32] hover:underline"
                >
                  View Details & Requirements
                </button>

                <button
                  onClick={() => {
                    setSelectedJob(job);
                    setAppliedSuccess(false);
                    setApplyModalOpen(true);
                  }}
                  className="px-5 py-2.5 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <span>Apply Now</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#D9A400]" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Job Details Drawer / Modal */}
      {selectedJob && !applyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-in fade-in">
          <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl max-w-xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-4 p-1 rounded-lg text-[#665F56] hover:bg-[#F7F2EA]"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] font-bold text-[#C99100] uppercase tracking-wider bg-[#F7F2EA] px-2.5 py-1 rounded-md border border-[#E3D7C8]">
              {selectedJob.category}
            </span>
            <h2 className="font-serif-heading font-extrabold text-2xl text-[#0F4D25] mt-2">
              {selectedJob.jobRole}
            </h2>
            <p className="text-xs font-bold text-[#176B32] mb-4">
              {selectedJob.companyName} • {selectedJob.location}
            </p>

            <div className="bg-[#F7F2EA] p-4 rounded-2xl border border-[#E3D7C8] grid grid-cols-2 gap-2 text-xs text-[#243127] mb-4">
              <div><strong>Experience:</strong> {selectedJob.experience}</div>
              <div><strong>Qualification:</strong> {selectedJob.qualification}</div>
              <div><strong>Job Type:</strong> {selectedJob.jobType}</div>
              <div><strong>Interview Mode:</strong> {selectedJob.interviewType}</div>
              <div><strong>Salary:</strong> {selectedJob.salaryRange || 'Standard'}</div>
              <div><strong>Deadline:</strong> {selectedJob.deadline}</div>
            </div>

            <div className="text-xs text-[#665F56] leading-relaxed mb-4">
              <h4 className="font-bold text-[#0F4D25] mb-1">Role Description:</h4>
              <p>{selectedJob.description}</p>
            </div>

            <div className="text-xs text-[#665F56] mb-6">
              <h4 className="font-bold text-[#0F4D25] mb-2">Requirements & Key Skills:</h4>
              <ul className="flex flex-col gap-1.5">
                {selectedJob.requirements.map((req, ridx) => (
                  <li key={ridx} className="flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-[#176B32] shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3 pt-4 border-t border-[#E3D7C8]">
              <button
                onClick={() => setSelectedJob(null)}
                className="w-1/2 py-2.5 bg-[#F7F2EA] text-[#665F56] font-semibold text-xs rounded-xl"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setAppliedSuccess(false);
                  setApplyModalOpen(true);
                }}
                className="w-1/2 py-2.5 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-md"
              >
                Apply for this Role
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Application Form Modal */}
      {applyModalOpen && selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-in fade-in">
          <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setApplyModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-[#665F56] hover:bg-[#F7F2EA]"
            >
              <X className="w-5 h-5" />
            </button>

            {appliedSuccess ? (
              <div className="text-center py-6 flex flex-col items-center gap-3">
                <CheckCircle className="w-12 h-12 text-[#176B32]" />
                <h3 className="font-serif-heading font-bold text-xl text-[#176B32]">
                  Application Submitted!
                </h3>
                <p className="text-xs text-[#665F56]">
                  Your application for <strong>{selectedJob.jobRole}</strong> at <strong>{selectedJob.companyName}</strong> has been logged with Career Advisor Consultancy.
                </p>
                <button
                  onClick={() => {
                    setApplyModalOpen(false);
                    setSelectedJob(null);
                  }}
                  className="mt-2 px-6 py-2.5 bg-[#176B32] text-[#FFFDF9] font-bold text-xs rounded-xl"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="flex flex-col gap-4 text-xs">
                <div>
                  <h3 className="font-serif-heading font-bold text-lg text-[#0F4D25]">
                    Apply for {selectedJob.jobRole}
                  </h3>
                  <p className="text-[11px] text-[#665F56]">
                    Company: {selectedJob.companyName}
                  </p>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ananya Sharma"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="ananya@example.com"
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl outline-none"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setApplyModalOpen(false)}
                    className="px-4 py-2 bg-[#F7F2EA] text-[#665F56] font-semibold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#176B32] text-[#FFFDF9] font-bold rounded-xl shadow-xs"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
