import React from 'react';
import { PageId } from '../types';
import { OfficialLogo } from '../components/OfficialLogo';
import { Target, HeartHandshake, BookOpen, ShieldCheck, Award, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBookModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenBookModal }) => {
  return (
    <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 flex flex-col gap-16">
      
      {/* Header Banner */}
      <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-8 sm:p-12 shadow-sm text-center max-w-4xl mx-auto">
        <span className="text-xs font-bold text-[#C99100] uppercase tracking-wider">
          About Career Advisor Consultancy
        </span>
        <h1 className="font-serif-heading font-extrabold text-3xl sm:text-5xl text-[#0F4D25] mt-2 mb-4">
          Guidance That Moves Your Career Forward.
        </h1>
        <p className="text-sm sm:text-base text-[#665F56] leading-relaxed max-w-2xl mx-auto">
          We empower job seekers, students, and fresh graduates with practical skills, ATS-aligned resumes, mock interview preparation, and direct access to corporate recruitment drives.
        </p>
      </div>

      {/* Brand Identity & Story Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-8 shadow-sm flex flex-col items-center text-center gap-6">
          <OfficialLogo size="xl" showBackgroundCard={true} />
          <p className="text-xs text-[#665F56] italic">
            "Professional career guidance, resume services, interview preparation, skill development and job opportunities — all under one roof."
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => onNavigate('submit-resume')}
              className="px-5 py-2.5 bg-[#176B32] text-[#FFFDF9] text-xs font-bold rounded-xl shadow-xs hover:bg-[#0F4D25]"
            >
              Submit Resume
            </button>
            <button
              onClick={onOpenBookModal}
              className="px-5 py-2.5 bg-[#F7F2EA] text-[#176B32] text-xs font-semibold rounded-xl border border-[#E3D7C8]"
            >
              Get Guidance
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h2 className="font-serif-heading font-bold text-2xl text-[#0F4D25]">
              Who We Are
            </h2>
            <p className="text-xs sm:text-sm text-[#665F56] mt-2 leading-relaxed">
              Career Advisor Consultancy was established with a single vision: to help candidates bridge the gap between educational qualifications and corporate expectations.
            </p>
            <p className="text-xs sm:text-sm text-[#665F56] mt-2 leading-relaxed">
              We understand that standard resumes often fail automated Applicant Tracking Systems (ATS), and capable candidates struggle during HR or technical interviews due to lack of mock practice. Our team provides realistic, human-centered guidance to solve these specific roadblocks.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl">
              <h3 className="font-serif-heading font-bold text-xl text-[#176B32]">Mission</h3>
              <p className="text-xs text-[#665F56] mt-1">
                To equip every candidate with the tools, skills, and confidence to succeed in competitive recruitment drives.
              </p>
            </div>

            <div className="p-4 bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl">
              <h3 className="font-serif-heading font-bold text-xl text-[#176B32]">Approach</h3>
              <p className="text-xs text-[#665F56] mt-1">
                Practical, candidate-centric, and outcome-oriented without unnecessary commercial noise.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Core Values */}
      <div>
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="font-serif-heading font-bold text-2xl text-[#0F4D25]">
            Our Core Values
          </h2>
          <p className="text-xs text-[#665F56] mt-1">
            Principles that guide every session, resume review, and course at our institute.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          <div className="bg-[#FFFDF9] border border-[#E3D7C8] p-5 rounded-2xl text-center flex flex-col items-center gap-2">
            <Award className="w-7 h-7 text-[#C99100]" />
            <h3 className="font-serif-heading font-bold text-base text-[#176B32]">Career Growth</h3>
            <p className="text-xs text-[#665F56]">Helping candidates achieve long-term professional development.</p>
          </div>

          <div className="bg-[#FFFDF9] border border-[#E3D7C8] p-5 rounded-2xl text-center flex flex-col items-center gap-2">
            <ShieldCheck className="w-7 h-7 text-[#C99100]" />
            <h3 className="font-serif-heading font-bold text-base text-[#176B32]">Integrity</h3>
            <p className="text-xs text-[#665F56]">Transparent guidance, realistic expectations, and authentic support.</p>
          </div>

          <div className="bg-[#FFFDF9] border border-[#E3D7C8] p-5 rounded-2xl text-center flex flex-col items-center gap-2">
            <HeartHandshake className="w-7 h-7 text-[#C99100]" />
            <h3 className="font-serif-heading font-bold text-base text-[#176B32]">Personal Guidance</h3>
            <p className="text-xs text-[#665F56]">1-on-1 attention tailored to each student's unique background.</p>
          </div>

          <div className="bg-[#FFFDF9] border border-[#E3D7C8] p-5 rounded-2xl text-center flex flex-col items-center gap-2">
            <BookOpen className="w-7 h-7 text-[#C99100]" />
            <h3 className="font-serif-heading font-bold text-base text-[#176B32]">Practical Learning</h3>
            <p className="text-xs text-[#665F56]">Real-world concepts and hands-on exercises over theoretical memorization.</p>
          </div>

          <div className="bg-[#FFFDF9] border border-[#E3D7C8] p-5 rounded-2xl text-center flex flex-col items-center gap-2">
            <Target className="w-7 h-7 text-[#C99100]" />
            <h3 className="font-serif-heading font-bold text-base text-[#176B32]">Results-Oriented</h3>
            <p className="text-xs text-[#665F56]">Focused on measurable outcomes: resume compatibility & interview readiness.</p>
          </div>

        </div>
      </div>

    </div>
  );
};
