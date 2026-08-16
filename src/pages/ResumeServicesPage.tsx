import React from 'react';
import { PageId } from '../types';
import { FileCheck, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Edit3, Linkedin, Target, Award } from 'lucide-react';

interface ResumeServicesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBookModal: (serviceName?: string) => void;
}

export const ResumeServicesPage: React.FC<ResumeServicesPageProps> = ({ onNavigate, onOpenBookModal }) => {
  const resumePillars = [
    {
      title: 'ATS Resume Building',
      desc: 'Optimized typography, clean single-column/two-column hierarchy, and standard headings that pass ATS parsers flawlessly.',
      icon: FileCheck
    },
    {
      title: 'Professional Resume Formatting',
      desc: 'Proper margins, font pairings, section order, and spacing that look executive and scannable for recruiters.',
      icon: ShieldCheck
    },
    {
      title: 'Resume Content Improvement',
      desc: 'Transform passive statements into action-oriented bullet points highlighting impact and specific responsibilities.',
      icon: Edit3
    },
    {
      title: 'Career Objective & Summary Writing',
      desc: 'Craft a concise, compelling summary section that captures your background, key strengths, and target role.',
      icon: Target
    },
    {
      title: 'Skills Optimization',
      desc: 'Categorize core technical skills, tools, frameworks, and soft skills aligned with specific job role descriptions.',
      icon: Award
    },
    {
      title: 'Project Description Enhancement',
      desc: 'Highlight academic, personal, or corporate projects using Problem-Solution-Result framework with technologies used.',
      icon: Sparkles
    },
    {
      title: 'LinkedIn Profile Guidance',
      desc: 'Align your LinkedIn headline, about summary, and experience section with your updated professional resume.',
      icon: Linkedin
    },
    {
      title: 'Detailed Resume Review & Editing',
      desc: '1-on-1 feedback session highlighting weak sections, grammatical fixes, formatting issues, and ATS keywords.',
      icon: CheckCircle2
    }
  ];

  return (
    <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 flex flex-col gap-12">
      
      {/* Header Banner */}
      <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-8 sm:p-12 text-center max-w-3xl mx-auto shadow-sm">
        <span className="text-xs font-bold text-[#C99100] uppercase tracking-wider">
          Professional Resume Solutions
        </span>
        <h1 className="font-serif-heading font-extrabold text-3xl sm:text-5xl text-[#0F4D25] mt-2 mb-4">
          Make Your Resume Work Harder for You.
        </h1>
        <p className="text-sm text-[#665F56] leading-relaxed max-w-xl mx-auto">
          Over 75% of resumes are filtered out by Applicant Tracking Systems before a human recruiter sees them. We ensure your resume is formatted, keyword-aligned, and structured to stand out.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <button
            onClick={() => onNavigate('submit-resume')}
            className="px-6 py-3 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <FileCheck className="w-4 h-4 text-[#D9A400]" />
            <span>Submit Resume for Review</span>
          </button>

          <button
            onClick={() => onOpenBookModal('ATS Resume Building')}
            className="px-6 py-3 bg-[#F7F2EA] hover:bg-[#E3D7C8]/50 text-[#176B32] font-semibold text-xs rounded-xl border border-[#E3D7C8] transition-all"
          >
            Book 1-on-1 Consultation
          </button>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {resumePillars.map((item, idx) => {
          const IconComponent = item.icon;
          return (
            <div
              key={idx}
              className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-6 card-hover flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#F7F2EA] flex items-center justify-center text-[#176B32] mb-4">
                  <IconComponent className="w-5 h-5 text-[#C99100]" />
                </div>
                <h3 className="font-serif-heading font-bold text-base text-[#0F4D25] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#665F56] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#E3D7C8]/60 flex items-center justify-between text-xs font-semibold text-[#176B32]">
                <span>Included Service</span>
                <CheckCircle2 className="w-4 h-4 text-[#176B32]" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA Card */}
      <div className="bg-[#176B32] text-[#FFFDF9] rounded-2xl p-8 text-center flex flex-col items-center gap-4 border border-[#C99100]">
        <h2 className="font-serif-heading font-bold text-2xl text-[#FFFDF9]">
          Get Your Resume ATS-Verified Today
        </h2>
        <p className="text-xs text-[#D0BCA7] max-w-lg">
          Upload your existing document. Our team will review your format, suggest tailored improvements, and deliver an updated professional CV.
        </p>
        <button
          onClick={() => onNavigate('submit-resume')}
          className="px-8 py-3 bg-[#C99100] hover:bg-[#D9A400] text-[#0F4D25] font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
        >
          <span>Submit Resume Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
