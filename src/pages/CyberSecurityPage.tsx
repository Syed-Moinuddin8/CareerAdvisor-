import React from 'react';
import { PageId } from '../types';
import { ShieldAlert, Sparkles, CheckCircle2, ArrowRight, Lock, Server, Terminal, AlertTriangle } from 'lucide-react';

interface CyberSecurityPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBookModal: (serviceName?: string) => void;
}

export const CyberSecurityPage: React.FC<CyberSecurityPageProps> = ({ onNavigate, onOpenBookModal }) => {
  const topics = [
    { title: 'Cybersecurity Fundamentals', desc: 'Core CIA triad (Confidentiality, Integrity, Availability), threat actors, and security principles.' },
    { title: 'Networking & TCP/IP Essentials', desc: 'OSI 7 layers, IPv4/IPv6, subnetting, Wireshark packet capture, DNS, HTTP/HTTPS, and firewalls.' },
    { title: 'Linux Administration for Security', desc: 'Linux CLI commands, permissions, user management, shell scripting, and log analysis.' },
    { title: 'Web Application Security & OWASP', desc: 'Understanding SQL Injection, Cross-Site Scripting (XSS), CSRF, and secure coding practices.' },
    { title: 'Ethical Hacking Fundamentals', desc: 'Reconnaissance, scanning techniques, vulnerability assessment, and responsible disclosure.' },
    { title: 'Security Operations & SOC Basics', desc: 'SIEM tools overview, alert triage, incident response steps, and log monitoring.' }
  ];

  return (
    <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 flex flex-col gap-12">
      
      {/* Hero Banner */}
      <div className="bg-[#176B32] text-[#FFFDF9] rounded-3xl p-8 sm:p-12 border border-[#C99100] shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <span className="text-xs font-bold text-[#D9A400] uppercase tracking-wider bg-[#0F4D25] px-3 py-1 rounded-full border border-[#D9A400]/40">
            Specialized Career Course
          </span>
          <h1 className="font-serif-heading font-extrabold text-3xl sm:text-5xl text-[#FFFDF9] mt-3 mb-4">
            Cyber Security & Threat Defense Training
          </h1>
          <p className="text-sm text-[#D0BCA7] leading-relaxed mb-6">
            Develop practical, job-ready security skills. Learn how modern IT networks operate, how vulnerabilities are detected, and how security analysts protect systems against cyber threats.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onOpenBookModal('Cyber Security Course')}
              className="px-6 py-3 bg-[#C99100] hover:bg-[#D9A400] text-[#0F4D25] font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Enquire About Cyber Security Course</span>
            </button>

            <button
              onClick={() => onNavigate('submit-resume')}
              className="px-5 py-3 bg-transparent border border-[#FFFDF9]/40 hover:bg-[#0F4D25] text-[#FFFDF9] font-semibold text-xs rounded-xl"
            >
              Submit Resume for Cyber Roles
            </button>
          </div>
        </div>
      </div>

      {/* Notice Card */}
      <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-4 text-xs text-[#665F56] flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-[#C99100] shrink-0" />
        <span>
          <strong className="text-[#0F4D25]">Customizable Curriculum:</strong> Course modules and batch schedules can be tailored by Career Advisor Consultancy based on candidate background and upcoming corporate recruitment drives.
        </span>
      </div>

      {/* Modules Grid */}
      <div>
        <h2 className="font-serif-heading font-bold text-2xl text-[#0F4D25] mb-6">
          Syllabus & Core Modules
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-6 card-hover flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#F7F2EA] flex items-center justify-center text-[#176B32] mb-3">
                  <Lock className="w-5 h-5 text-[#C99100]" />
                </div>
                <h3 className="font-serif-heading font-bold text-base text-[#0F4D25] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#665F56] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E3D7C8]/60 text-xs font-semibold text-[#176B32] flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-[#176B32]" />
                <span>Hands-on Lab Included</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
