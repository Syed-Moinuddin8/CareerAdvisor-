import React, { useState } from 'react';
import { PageId } from '../types';
import { OfficialLogo } from '../components/OfficialLogo';
import { INITIAL_SERVICES, SAMPLE_FAQS } from '../data/initialData';
import { getTestimonials, getSiteSettings } from '../data/store';
import { 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Briefcase, 
  Award, 
  BookOpen, 
  Users, 
  ChevronDown, 
  ChevronUp,
  MapPin,
  ShieldCheck,
  Building,
  Target,
  GraduationCap,
  Megaphone
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenBookModal: (serviceName?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenBookModal }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const testimonials = getTestimonials();
  const siteSettings = getSiteSettings();

  return (
    <div className="flex flex-col pb-16">
      
      {/* Top Announcement Banner if set in Admin Panel */}
      {siteSettings.announcementBanner && (
        <div className="bg-[#176B32] text-[#FFFDF9] py-2 px-3 sm:py-2.5 sm:px-4 text-xs font-semibold shadow-xs border-b border-[#C99100] w-full">
          <div className="max-w-[1536px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 text-center">
            <div className="flex items-center justify-center gap-2">
              <Megaphone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D9A400] shrink-0" />
              <span className="leading-snug text-[11px] sm:text-xs">{siteSettings.announcementBanner}</span>
            </div>
            <button 
              onClick={() => onNavigate('jobs')} 
              className="inline-flex items-center gap-1 text-[#D9A400] hover:text-[#FFFDF9] font-bold text-[11px] sm:text-xs underline underline-offset-2 transition-colors whitespace-nowrap"
            >
              <span>Explore Openings</span>
              <span>&rarr;</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Sections with consistent spacing */}
      <div className="flex flex-col gap-12 md:gap-20">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F7F2EA] via-[#FFFDF9] to-[#F7F2EA] pt-6 sm:pt-8 md:pt-10 pb-8 sm:pb-12 md:pb-16 border-b border-[#E3D7C8]">
          
          {/* Subtle Decorative Gold Rays in Background */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1536px] h-full opacity-15 pointer-events-none">
            <div className="absolute top-10 left-10 w-96 h-96 bg-[#D9A400] rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#176B32] rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-[1536px] mx-auto px-3.5 sm:px-8 lg:px-12 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-center">
              
              {/* Hero Left Content */}
              <div className="md:col-span-7 flex flex-col gap-4 sm:gap-6 text-left items-start">
                
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-1.5 rounded-full bg-[#FFFDF9] border border-[#E3D7C8] shadow-xs w-fit self-start">
                  <span className="w-2 h-2 rounded-full bg-[#C99100] animate-pulse shrink-0"></span>
                  <span className="text-[10px] sm:text-xs font-bold text-[#176B32] uppercase tracking-normal sm:tracking-wider leading-none">
                    {siteSettings.heroBadge}
                  </span>
                </div>

              {/* Headline */}
              <h1 className="font-serif-heading font-extrabold text-2xl sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl text-[#0F4D25] leading-[1.2] tracking-tight">
                {siteSettings.heroHeadline}
              </h1>

              {/* Tagline & Supporting text */}
              <p className="text-xs sm:text-base md:text-lg text-[#665F56] font-normal leading-relaxed max-w-2xl">
                {siteSettings.heroTagline}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                <button
                  onClick={() => onOpenBookModal('Career Guidance')}
                  className="w-full sm:w-auto h-11 sm:h-12 px-5 sm:px-6 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-xs sm:text-sm rounded-xl shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center gap-2 border border-[#176B32] whitespace-nowrap active:scale-[0.99]"
                >
                  <Sparkles className="w-4 h-4 text-[#D9A400] shrink-0" />
                  <span>Get Career Guidance</span>
                </button>

                <button
                  onClick={() => onNavigate('submit-resume')}
                  className="w-full sm:w-auto h-11 sm:h-12 px-5 sm:px-6 bg-[#FFFDF9] hover:bg-[#F7F2EA] text-[#176B32] font-bold text-xs sm:text-sm rounded-xl shadow-xs border border-[#176B32]/30 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap active:scale-[0.99]"
                >
                  <FileText className="w-4 h-4 text-[#C99100] shrink-0" />
                  <span>Submit Your Resume</span>
                </button>

                <button
                  onClick={() => onNavigate('jobs')}
                  className="w-full sm:w-auto h-10 sm:h-12 px-3 sm:px-4 text-[#665F56] hover:text-[#0F4D25] font-semibold text-xs transition-colors inline-flex items-center justify-center gap-1.5 hover:bg-[#E3D7C8]/20 rounded-xl"
                >
                  <span>Explore Job Openings</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C99100] shrink-0" />
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-3 sm:pt-4 border-t border-[#E3D7C8] grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2 text-[11px] sm:text-xs text-[#665F56]">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#176B32] shrink-0" />
                  <span className="font-semibold text-[#243127]">ATS Ready</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#176B32] shrink-0" />
                  <span className="font-semibold text-[#243127]">Mock HR</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#176B32] shrink-0" />
                  <span className="font-semibold text-[#243127]">Verified Drives</span>
                </div>
              </div>

            </div>

            {/* Hero Right Visual: Brand Identity Showcase */}
            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="relative w-full max-w-md lg:max-w-[460px] bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 shadow-xl gold-shadow flex flex-col items-center text-center gap-4 sm:gap-5">
                
                {/* Embedded Logo Frame with Paper texture effect */}
                <div className="p-3.5 sm:p-5 bg-[#F7F2EA] rounded-xl sm:rounded-2xl border border-[#E3D7C8] w-full flex flex-col items-center justify-center shadow-inner relative">
                  <OfficialLogo size="xl" showBackgroundCard={false} className="max-w-full justify-center" />
                  
                  <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-[#D0BCA7]/40 w-full flex items-center justify-between text-[10px] sm:text-[11px] font-semibold text-[#665F56]">
                    <span>ESTD. CAREER CONSULTANCY</span>
                    <span className="text-[#176B32]">JOB READY</span>
                  </div>
                </div>

                {/* Editorial Quote Card */}
                <div className="bg-[#176B32] text-[#FFFDF9] p-3 sm:p-4 rounded-xl text-left text-xs w-full shadow-md flex items-start gap-2.5 sm:gap-3">
                  <div className="p-1.5 sm:p-2 bg-[#0F4D25] rounded-lg shrink-0 text-[#D9A400]">
                    <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="font-serif-heading font-bold text-xs sm:text-sm text-[#FFFDF9] leading-snug">
                      "Build Your Career. Build Your Confidence. Get Hired."
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-[#D0BCA7] mt-0.5">
                      Personalized 1-on-1 resume reviews & interview coaching.
                    </p>
                  </div>
                </div>

                {/* Quick Action Ribbon */}
                <div className="w-full grid grid-cols-2 gap-2 text-xs font-semibold">
                  <button
                    onClick={() => onNavigate('walk-ins')}
                    className="p-2 sm:p-2.5 bg-[#F7F2EA] hover:bg-[#E3D7C8]/50 text-[#176B32] rounded-xl border border-[#E3D7C8] flex items-center justify-center gap-1.5 transition-colors text-[11px] sm:text-xs"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#C99100] shrink-0" />
                    <span className="whitespace-nowrap">Walk-In Drives</span>
                  </button>

                  <button
                    onClick={() => onNavigate('job-referrals')}
                    className="p-2 sm:p-2.5 bg-[#F7F2EA] hover:bg-[#E3D7C8]/50 text-[#176B32] rounded-xl border border-[#E3D7C8] flex items-center justify-center gap-1.5 transition-colors text-[11px] sm:text-xs"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-[#C99100] shrink-0" />
                    <span className="whitespace-nowrap">Job Referrals</span>
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. TRUST SECTION */}
      <section className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-serif-heading font-bold text-2xl sm:text-3xl text-[#0F4D25]">
            Everything You Need to Become Career-Ready
          </h2>
          <p className="text-xs sm:text-sm text-[#665F56] mt-2">
            We bridge the gap between academic education and corporate hiring requirements through structured career support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-5 card-hover flex flex-col gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#F7F2EA] flex items-center justify-center text-[#176B32]">
              <FileText className="w-5 h-5 text-[#C99100]" />
            </div>
            <h3 className="font-serif-heading font-bold text-base text-[#176B32]">
              Resume Support
            </h3>
            <p className="text-xs text-[#665F56] leading-relaxed">
              ATS-compliant structuring, skill highlight, and professional formatting tailored to your target industry.
            </p>
          </div>

          <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-5 card-hover flex flex-col gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#F7F2EA] flex items-center justify-center text-[#176B32]">
              <Users className="w-5 h-5 text-[#C99100]" />
            </div>
            <h3 className="font-serif-heading font-bold text-base text-[#176B32]">
              Interview Preparation
            </h3>
            <p className="text-xs text-[#665F56] leading-relaxed">
              Mock technical & HR interview sessions with actionable feedback to overcome nervousness and build confidence.
            </p>
          </div>

          <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-5 card-hover flex flex-col gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#F7F2EA] flex items-center justify-center text-[#176B32]">
              <BookOpen className="w-5 h-5 text-[#C99100]" />
            </div>
            <h3 className="font-serif-heading font-bold text-base text-[#176B32]">
              Skill Development
            </h3>
            <p className="text-xs text-[#665F56] leading-relaxed">
              Hands-on cybersecurity and programming language courses designed around real job requirements.
            </p>
          </div>

          <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-5 card-hover flex flex-col gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#F7F2EA] flex items-center justify-center text-[#176B32]">
              <Briefcase className="w-5 h-5 text-[#C99100]" />
            </div>
            <h3 className="font-serif-heading font-bold text-base text-[#176B32]">
              Job Opportunities
            </h3>
            <p className="text-xs text-[#665F56] leading-relaxed">
              Access curated openings, walk-in interview schedules, and direct referral opportunities for freshers & experienced.
            </p>
          </div>

          <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-5 card-hover flex flex-col gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#F7F2EA] flex items-center justify-center text-[#176B32]">
              <Sparkles className="w-5 h-5 text-[#C99100]" />
            </div>
            <h3 className="font-serif-heading font-bold text-base text-[#176B32]">
              Career Guidance
            </h3>
            <p className="text-xs text-[#665F56] leading-relaxed">
              Individual career roadmap counseling to choose the right path based on your background and interests.
            </p>
          </div>

        </div>
      </section>

      {/* 3. FEATURED CAREER JOURNEY: FROM RESUME TO RECRUITMENT */}
      <section className="bg-[#FFFDF9] py-14 border-y border-[#E3D7C8]">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#C99100] uppercase tracking-widest">
              4-Step Proven Approach
            </span>
            <h2 className="font-serif-heading font-bold text-2xl sm:text-3xl text-[#0F4D25] mt-1">
              From Resume to Recruitment
            </h2>
            <p className="text-xs sm:text-sm text-[#665F56] mt-2">
              Our step-by-step career development process ensures you enter the job market fully prepared.
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Subtle Gold Connecting Line on Desktop */}
            <div className="hidden md:block absolute top-12 left-12 right-12 h-[2px] bg-gradient-to-r from-[#C99100] via-[#D9A400] to-[#C99100] z-0"></div>

            {/* Step 01 */}
            <div className="relative z-10 bg-[#F7F2EA] border border-[#E3D7C8] rounded-2xl p-6 flex flex-col items-center text-center shadow-xs">
              <div className="w-12 h-12 rounded-full bg-[#176B32] text-[#FFFDF9] font-bold text-lg flex items-center justify-center mb-4 border-2 border-[#D9A400]">
                01
              </div>
              <h3 className="font-serif-heading font-bold text-lg text-[#0F4D25]">
                Build Your Resume
              </h3>
              <p className="text-xs text-[#665F56] mt-2 leading-relaxed">
                Submit your current resume for ATS formatting and professional review by our career team.
              </p>
            </div>

            {/* Step 02 */}
            <div className="relative z-10 bg-[#F7F2EA] border border-[#E3D7C8] rounded-2xl p-6 flex flex-col items-center text-center shadow-xs">
              <div className="w-12 h-12 rounded-full bg-[#176B32] text-[#FFFDF9] font-bold text-lg flex items-center justify-center mb-4 border-2 border-[#D9A400]">
                02
              </div>
              <h3 className="font-serif-heading font-bold text-lg text-[#0F4D25]">
                Develop Your Skills
              </h3>
              <p className="text-xs text-[#665F56] mt-2 leading-relaxed">
                Upskill in high-demand domains such as Cyber Security, Python, Java, SQL, or Web Development.
              </p>
            </div>

            {/* Step 03 */}
            <div className="relative z-10 bg-[#F7F2EA] border border-[#E3D7C8] rounded-2xl p-6 flex flex-col items-center text-center shadow-xs">
              <div className="w-12 h-12 rounded-full bg-[#176B32] text-[#FFFDF9] font-bold text-lg flex items-center justify-center mb-4 border-2 border-[#D9A400]">
                03
              </div>
              <h3 className="font-serif-heading font-bold text-lg text-[#0F4D25]">
                Prepare for Interviews
              </h3>
              <p className="text-xs text-[#665F56] mt-2 leading-relaxed">
                Practice with real-world HR, technical, and GD mock interviews to articulate your strengths clearly.
              </p>
            </div>

            {/* Step 04 */}
            <div className="relative z-10 bg-[#F7F2EA] border border-[#E3D7C8] rounded-2xl p-6 flex flex-col items-center text-center shadow-xs">
              <div className="w-12 h-12 rounded-full bg-[#176B32] text-[#FFFDF9] font-bold text-lg flex items-center justify-center mb-4 border-2 border-[#D9A400]">
                04
              </div>
              <h3 className="font-serif-heading font-bold text-lg text-[#0F4D25]">
                Find Opportunity
              </h3>
              <p className="text-xs text-[#665F56] mt-2 leading-relaxed">
                Apply for job opportunities, walk-in drives, and request corporate referral assistance.
              </p>
            </div>

          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => onNavigate('submit-resume')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-md transition-all"
            >
              <span>Start Your Journey - Submit Resume</span>
              <ArrowRight className="w-4 h-4 text-[#D9A400]" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold text-[#C99100] uppercase tracking-wider">
              Comprehensive Career Solutions
            </span>
            <h2 className="font-serif-heading font-bold text-2xl sm:text-3xl text-[#0F4D25] mt-1">
              Our Career Services
            </h2>
          </div>
          <button
            onClick={() => onNavigate('services')}
            className="text-xs font-bold text-[#176B32] hover:text-[#0F4D25] flex items-center gap-1"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4 text-[#C99100]" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INITIAL_SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-6 card-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F7F2EA] flex items-center justify-center text-[#176B32]">
                    <ShieldCheck className="w-5 h-5 text-[#C99100]" />
                  </div>
                  <span className="text-[10px] font-bold text-[#665F56] uppercase tracking-wider bg-[#F7F2EA] px-2.5 py-1 rounded-md">
                    Consultancy Service
                  </span>
                </div>

                <h3 className="font-serif-heading font-bold text-lg text-[#0F4D25] mb-2">
                  {service.title}
                </h3>
                <p className="text-xs text-[#665F56] leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E3D7C8]/60 flex items-center justify-between gap-2">
                <button
                  onClick={() => onNavigate(service.pageId)}
                  className="text-xs font-bold text-[#176B32] hover:text-[#0F4D25] inline-flex items-center gap-1 group"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C99100] group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onOpenBookModal(service.title)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#FFFDF9] bg-[#176B32] hover:bg-[#0F4D25] rounded-xl shadow-xs hover:shadow-md transition-all border border-[#176B32]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D9A400]" />
                  <span>Book Session</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY CHOOSE CAREER ADVISOR CONSULTANCY */}
      <section className="bg-[#176B32] text-[#FFFDF9] py-14">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-serif-heading font-bold text-2xl sm:text-3xl text-[#FFFDF9]">
              Why Choose Career Advisor Consultancy?
            </h2>
            <p className="text-xs sm:text-sm text-[#D0BCA7] mt-2">
              We focus on practical, career-oriented preparation rather than theoretical generic guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-[#0F4D25] border border-[#176B32] p-6 rounded-2xl flex flex-col gap-3">
              <Award className="w-8 h-8 text-[#D9A400]" />
              <h3 className="font-serif-heading font-bold text-lg text-[#FFFDF9]">
                Personalized Career Guidance
              </h3>
              <p className="text-xs text-[#F7F2EA]/80 leading-relaxed">
                Every candidate receives tailored advice based on their qualification, target role, and strengths rather than generic template recommendations.
              </p>
            </div>

            <div className="bg-[#0F4D25] border border-[#176B32] p-6 rounded-2xl flex flex-col gap-3">
              <FileText className="w-8 h-8 text-[#D9A400]" />
              <h3 className="font-serif-heading font-bold text-lg text-[#FFFDF9]">
                Professional Resume Support
              </h3>
              <p className="text-xs text-[#F7F2EA]/80 leading-relaxed">
                Modern recruitment software filters out poorly formatted resumes. We structure ATS-compliant documents to improve employer response rates.
              </p>
            </div>

            <div className="bg-[#0F4D25] border border-[#176B32] p-6 rounded-2xl flex flex-col gap-3">
              <Target className="w-8 h-8 text-[#D9A400]" />
              <h3 className="font-serif-heading font-bold text-lg text-[#FFFDF9]">
                Practical Interview Preparation
              </h3>
              <p className="text-xs text-[#F7F2EA]/80 leading-relaxed">
                Mock interviews with real HR and technical questions prepare you to answer self-introductions, technical concepts, and salary discussions naturally.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION (Admin Editable Notice) */}
      <section className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-[#C99100] uppercase tracking-wider">
            Candidate Feedback
          </span>
          <h2 className="font-serif-heading font-bold text-2xl sm:text-3xl text-[#0F4D25] mt-1">
            Candidate Testimonials
          </h2>
          <p className="text-xs text-[#665F56] mt-1">
            Real feedback from job seekers and students who used our services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className={`p-6 rounded-2xl border ${
                item.isPlaceholder
                  ? 'bg-[#F7F2EA] border-dashed border-[#C99100]'
                  : 'bg-[#FFFDF9] border-[#E3D7C8]'
              } flex flex-col justify-between shadow-xs`}
            >
              <div>
                {item.isPlaceholder && (
                  <span className="inline-block text-[10px] font-bold text-[#C99100] uppercase tracking-wider bg-[#FFFDF9] px-2 py-0.5 rounded border border-[#E3D7C8] mb-2">
                    Admin Editable Slot
                  </span>
                )}
                <p className="text-xs text-[#243127] italic leading-relaxed">
                  "{item.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E3D7C8]/60 flex items-center justify-between">
                <div>
                  <h4 className="font-serif-heading font-bold text-sm text-[#0F4D25]">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-[#665F56]">
                    {item.role}
                  </p>
                </div>
                <Sparkles className="w-4 h-4 text-[#C99100]" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="font-serif-heading font-bold text-2xl text-[#0F4D25]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {SAMPLE_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full text-left p-4 font-serif-heading font-bold text-sm text-[#0F4D25] flex items-center justify-between gap-4"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#C99100] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#665F56] shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="p-4 pt-0 text-xs text-[#665F56] leading-relaxed border-t border-[#E3D7C8]/40 bg-[#F7F2EA]/40">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. BOTTOM CALL-TO-ACTION BANNER */}
      <section className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="bg-gradient-to-r from-[#0F4D25] via-[#176B32] to-[#0F4D25] text-[#FFFDF9] rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-xl border border-[#C99100]">
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-4">
            <h2 className="font-serif-heading font-extrabold text-2xl sm:text-4xl text-[#FFFDF9]">
              Ready to Advance Your Career?
            </h2>
            <p className="text-xs sm:text-sm text-[#D0BCA7] leading-relaxed">
              Submit your resume today for professional ATS review, or book a career guidance session with our consultancy experts.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
              <button
                onClick={() => onNavigate('submit-resume')}
                className="px-6 py-3 bg-[#C99100] hover:bg-[#D9A400] text-[#0F4D25] font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>Submit Your Resume</span>
              </button>

              <button
                onClick={() => onOpenBookModal('Career Guidance')}
                className="px-6 py-3 bg-transparent border border-[#FFFDF9]/40 hover:bg-[#0F4D25] text-[#FFFDF9] font-semibold text-xs rounded-xl transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#D9A400]" />
                <span>Get Guidance</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      </div>
    </div>
  );
};
