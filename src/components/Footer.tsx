import React, { useState } from 'react';
import { PageId } from '../types';
import { OfficialLogo } from './OfficialLogo';
import { getSiteSettings } from '../data/store';
import { Phone, Mail, MapPin, MessageSquare, Lock } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenBookModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBookModal }) => {
  const siteSettings = getSiteSettings();
  const [clickCount, setClickCount] = useState(0);

  // Secret triple click handler for logo / copyright
  const handleSecretClick = () => {
    const nextCount = clickCount + 1;
    if (nextCount >= 3) {
      setClickCount(0);
      onNavigate('admin-login');
    } else {
      setClickCount(nextCount);
      // Reset count after 2 seconds if not completed
      setTimeout(() => setClickCount(0), 2000);
    }
  };

  return (
    <footer className="bg-[#0F4D25] text-[#F7F2EA] pt-16 pb-8 border-t-4 border-[#C99100]">
      <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#176B32]">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div 
              onClick={handleSecretClick}
              title="Career Advisor Consultancy"
              className="bg-[#FFFDF9] p-3 rounded-xl inline-block w-fit cursor-pointer select-none active:scale-95 transition-transform"
            >
              <OfficialLogo size="md" />
            </div>

            <p className="font-serif-heading text-[#D0BCA7] text-lg italic mt-1">
              "Build Your Career. Build Your Confidence. Get Hired."
            </p>

            <p className="text-xs text-[#F7F2EA]/80 leading-relaxed max-w-sm">
              Career Advisor Consultancy provides professional career guidance, ATS resume building, interview preparation, technical skills development, job referrals, and walk-in recruitment assistance for students and job seekers.
            </p>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-2">
              <button
                onClick={onOpenBookModal}
                className="px-3.5 py-2 bg-[#C99100] hover:bg-[#D9A400] text-[#0F4D25] text-xs font-bold rounded-lg transition-colors whitespace-nowrap"
              >
                Get Career Guidance
              </button>
              <button
                onClick={() => onNavigate('submit-resume')}
                className="px-3.5 py-2 bg-transparent border border-[#D0BCA7]/40 hover:bg-[#176B32] text-[#FFFDF9] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                Submit Resume
              </button>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif-heading text-base font-bold text-[#D9A400] uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2 text-xs text-[#F7F2EA]/80">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-[#D9A400] transition-colors">Home</button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-[#D9A400] transition-colors">About Us</button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-[#D9A400] transition-colors">Career Services</button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-[#D9A400] transition-colors">Skill Courses</button>
              </li>
              <li>
                <button onClick={() => onNavigate('jobs')} className="hover:text-[#D9A400] transition-colors">Job Opportunities</button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-[#D9A400] transition-colors">Contact Us</button>
              </li>
            </ul>
          </div>

          {/* Column 3: Career Services */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif-heading text-base font-bold text-[#D9A400] uppercase tracking-wider">
              Career Services
            </h4>
            <ul className="flex flex-col gap-2 text-xs text-[#F7F2EA]/80">
              <li>
                <button onClick={() => onNavigate('resume-services')} className="hover:text-[#D9A400] transition-colors">ATS Resume Building</button>
              </li>
              <li>
                <button onClick={() => onNavigate('resume-services')} className="hover:text-[#D9A400] transition-colors">Resume Guidance</button>
              </li>
              <li>
                <button onClick={() => onNavigate('interview-prep')} className="hover:text-[#D9A400] transition-colors">HR & Tech Mock Interviews</button>
              </li>
              <li>
                <button onClick={() => onNavigate('gd-prep')} className="hover:text-[#D9A400] transition-colors">Group Discussion Skills</button>
              </li>
              <li>
                <button onClick={() => onNavigate('cyber-security')} className="hover:text-[#D9A400] transition-colors">Cyber Security Course</button>
              </li>
              <li>
                <button onClick={() => onNavigate('programming-courses')} className="hover:text-[#D9A400] transition-colors">Programming Courses</button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info (Editable from Admin) */}
          <div className="flex flex-col gap-3">
            <h4 className="font-serif-heading text-base font-bold text-[#D9A400] uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="flex flex-col gap-3 text-xs text-[#F7F2EA]/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D9A400] shrink-0 mt-0.5" />
                <a href={`tel:${siteSettings.contactPhone}`} className="hover:text-[#D9A400] transition-colors">
                  {siteSettings.contactPhone} (Enquiry Line)
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#D9A400] shrink-0 mt-0.5" />
                <a href={`https://wa.me/${siteSettings.whatsappNumber || '919876543210'}`} target="_blank" rel="noreferrer" className="hover:text-[#D9A400] transition-colors">
                  WhatsApp: {siteSettings.contactPhone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D9A400] shrink-0 mt-0.5" />
                <a href={`mailto:${siteSettings.contactEmail}`} className="hover:text-[#D9A400] transition-colors">
                  {siteSettings.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9A400] shrink-0 mt-0.5" />
                <span>
                  {siteSettings.officeAddress}
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar with Secret Admin Triggers */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#D0BCA7]">
          <div className="flex items-center gap-1.5">
            {/* Secret Button 1: Click the copyright symbol */}
            <button
              onClick={() => onNavigate('admin-login')}
              className="p-1 -ml-1 text-[#D0BCA7] hover:text-[#D9A400] transition-colors focus:outline-none cursor-pointer"
              title="© 2026"
            >
              ©
            </button>
            <span 
              onClick={handleSecretClick}
              className="cursor-default select-none"
            >
              2026 Career Advisor Consultancy. All Rights Reserved.
            </span>
            {/* Secret Button 2: Subtle discreet lock icon with gentle hover */}
            <button
              onClick={() => onNavigate('admin-login')}
              className="p-1 opacity-20 hover:opacity-90 hover:text-[#D9A400] transition-all rounded focus:outline-none cursor-pointer ml-1"
              title="Admin Access"
              aria-label="Staff Portal"
            >
              <Lock className="w-3 h-3" />
            </button>
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-[#FFFDF9] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#FFFDF9] cursor-pointer">Terms & Conditions</span>
            <span className="hover:text-[#FFFDF9] cursor-pointer">Disclaimer</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
