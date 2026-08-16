import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { OfficialLogo } from './OfficialLogo';
import { 
  Menu, 
  X, 
  FileText, 
  Sparkles, 
  UserCheck, 
  ShieldCheck, 
  ChevronDown
} from 'lucide-react';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenBookModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onOpenBookModal
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; page: PageId; hasDropdown?: boolean }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Services', page: 'services', hasDropdown: true },
    { label: 'Courses', page: 'courses' },
    { label: 'Jobs', page: 'jobs' },
    { label: 'Contact', page: 'contact' }
  ];

  const serviceDropdownItems: { label: string; page: PageId; desc: string }[] = [
    { label: 'ATS Resume Building', page: 'resume-services', desc: 'ATS-optimized professional resumes' },
    { label: 'Interview Preparation', page: 'interview-prep', desc: 'HR & Technical mock interview guidance' },
    { label: 'Group Discussion Prep', page: 'gd-prep', desc: 'Develop communication & GD leadership' },
    { label: 'Cyber Security Courses', page: 'cyber-security', desc: 'Practical ethical security fundamentals' },
    { label: 'Programming Courses', page: 'programming-courses', desc: 'Python, Java, Web Dev & SQL' },
    { label: 'Job Referrals', page: 'job-referrals', desc: 'Connect with employer referral channels' },
    { label: 'Walk-In Interviews', page: 'walk-ins', desc: 'Verified local recruitment drives' }
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F7F2EA]/95 backdrop-blur-md shadow-md border-b border-[#E3D7C8] py-2 sm:py-2.5'
          : 'bg-[#F7F2EA] border-b border-[#E3D7C8]/80 py-2.5 sm:py-3.5'
      }`}
    >
      <div className="max-w-[1536px] mx-auto px-3 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Logo */}
          <OfficialLogo
            size="md"
            onClick={() => onNavigate('home')}
          />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activePage === link.page || 
                (link.page === 'services' && ['services', 'gd-prep', 'cyber-security', 'programming-courses', 'job-referrals', 'walk-ins', 'resume-services', 'interview-prep'].includes(activePage));

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      onClick={() => onNavigate('services')}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-[#176B32] bg-[#E3D7C8]/40 font-semibold'
                          : 'text-[#243127] hover:text-[#176B32] hover:bg-[#E3D7C8]/20'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                    </button>

                    {/* Services Dropdown Menu */}
                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 w-72 bg-[#FFFDF9] border border-[#E3D7C8] rounded-xl shadow-xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                        {serviceDropdownItems.map((item) => (
                          <button
                            key={item.label}
                            onClick={() => {
                              onNavigate(item.page);
                              setServicesDropdownOpen(false);
                            }}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F7F2EA] transition-colors group"
                          >
                            <div className="text-xs font-semibold text-[#176B32] group-hover:text-[#0F4D25]">
                              {item.label}
                            </div>
                            <div className="text-[11px] text-[#665F56] line-clamp-1">
                              {item.desc}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={link.label}
                  onClick={() => onNavigate(link.page)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#176B32] bg-[#E3D7C8]/40 font-semibold'
                      : 'text-[#243127] hover:text-[#176B32] hover:bg-[#E3D7C8]/20'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-2.5">
            {/* Secondary CTA: Get Guidance */}
            <button
              onClick={onOpenBookModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#176B32] border border-[#176B32]/30 rounded-lg hover:bg-[#176B32]/10 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C99100]" />
              <span>Get Career Guidance</span>
            </button>

            {/* Primary CTA: Submit Resume */}
            <button
              onClick={() => onNavigate('submit-resume')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#FFFDF9] bg-[#176B32] hover:bg-[#0F4D25] rounded-lg shadow-sm hover:shadow-md transition-all border border-[#176B32]"
            >
              <FileText className="w-3.5 h-3.5 text-[#D9A400]" />
              <span>Submit Resume</span>
            </button>
          </div>

          {/* Mobile Menu Button & Quick Action */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => onNavigate('submit-resume')}
              className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-bold text-[#FFFDF9] bg-[#176B32] hover:bg-[#0F4D25] rounded-lg shadow-xs whitespace-nowrap active:scale-95 transition-all border border-[#176B32]"
            >
              <FileText className="w-3 h-3 text-[#D9A400] shrink-0" />
              <span>Resume</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#243127] hover:bg-[#E3D7C8]/50 rounded-xl active:bg-[#E3D7C8]/70 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFDF9] border-b border-[#E3D7C8] px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => {
                  onNavigate(link.page);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activePage === link.page
                    ? 'text-[#176B32] bg-[#F7F2EA] font-semibold'
                    : 'text-[#243127] hover:bg-[#F7F2EA]'
                }`}
              >
                {link.label}
              </button>
            ))}

            <div className="h-[1px] bg-[#E3D7C8] my-2"></div>

            <div className="flex flex-col gap-2 pt-1">
              <button
                onClick={() => {
                  onOpenBookModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#176B32] bg-[#F7F2EA] border border-[#176B32]/30 rounded-lg"
              >
                <Sparkles className="w-4 h-4 text-[#C99100]" />
                <span>Get Career Guidance</span>
              </button>

              <button
                onClick={() => {
                  onNavigate('submit-resume');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#FFFDF9] bg-[#176B32] rounded-lg"
              >
                <FileText className="w-4 h-4 text-[#D9A400]" />
                <span>Submit Your Resume</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
