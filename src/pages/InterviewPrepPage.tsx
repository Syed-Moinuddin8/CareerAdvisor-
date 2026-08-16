import React, { useState } from 'react';
import { PageId } from '../types';
import { UserCheck, Sparkles, MessageSquare, Award, ArrowRight, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

interface InterviewPrepPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBookModal: (serviceName?: string) => void;
}

export const InterviewPrepPage: React.FC<InterviewPrepPageProps> = ({ onNavigate, onOpenBookModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<'HR' | 'Technical' | 'CustomerSupport'>('HR');
  const [openCardIndex, setOpenCardIndex] = useState<number | null>(0);

  const pillars = [
    { title: 'HR Interview Preparation', desc: 'Framing behavioral responses using STAR method (Situation, Task, Action, Result).' },
    { title: 'Technical Interview Preparation', desc: 'Domain-specific problem solving, core fundamentals, and project walk-throughs.' },
    { title: '1-on-1 Mock Interviews', desc: 'Simulated interview drives with detailed feedback on tone, answers, and clarity.' },
    { title: 'Communication Skills', desc: 'Improving vocabulary, sentence structure, active listening, and concise articulation.' },
    { title: 'Self-Introduction Prep', desc: 'Mastering the crucial first 90 seconds ("Tell me about yourself") to leave a strong impression.' },
    { title: 'Salary Discussion Guidance', desc: 'Negotiating CTC expectations professionally based on industry standards.' },
    { title: 'Professional Etiquette', desc: 'Body language, eye contact, virtual interview setup, and follow-up etiquette.' },
    { title: 'Customer Support Interviews', desc: 'Handling scenario questions, customer conflict resolution, and accent neutrality.' }
  ];

  const sampleQuestions = {
    HR: [
      {
        q: "Tell me about yourself and your career background.",
        guidance: "Structure your response in 3 key parts: 1) Education & degree background, 2) Core technical skills & key projects completed, 3) Why you are passionate about this role.",
        sampleSnippet: "'I recently graduated with a B.Tech in Computer Science. Over the past year, I focused on building web applications using Python and SQL. In my capstone project, I developed an automated inventory tracker. I am looking forward to applying my problem-solving skills in a software engineering role with your team.'"
      },
      {
        q: "What are your greatest strengths and areas for improvement?",
        guidance: "Pair a genuine strength with a real example. For weaknesses, pick a real skill you are actively working to improve.",
        sampleSnippet: "'My key strength is my analytical persistence—when debugging code, I systematically trace errors until solved. As an area for growth, I used to feel nervous speaking in large groups, so I completed a Group Discussion workshop to build public speaking confidence.'"
      },
      {
        q: "Where do you see yourself in 3 to 5 years?",
        guidance: "Express commitment to growth within the domain while aligning with organizational goals.",
        sampleSnippet: "'In 3 to 5 years, I see myself taking ownership of complex technical modules, mentoring junior developers, and contributing to high-impact projects within the company.'"
      }
    ],
    Technical: [
      {
        q: "How do you explain Object-Oriented Programming (OOP) concepts to a non-technical person?",
        guidance: "Use simple real-world analogies (e.g. Car or Blueprint) to explain Encapsulation, Abstraction, Inheritance, and Polymorphism.",
        sampleSnippet: "'A Class is like an architectural blueprint for a house, while an Object is the actual built house. Encapsulation is like hiding the electrical wiring inside the wall so you only interact with the switch.'"
      },
      {
        q: "What is the difference between SQL Primary Key and Foreign Key?",
        guidance: "Define uniqueness vs relational binding cleanly.",
        sampleSnippet: "'A Primary Key uniquely identifies each record in a table and cannot contain NULL values. A Foreign Key is a field in one table that refers to the Primary Key in another table to establish relationships.'"
      }
    ],
    CustomerSupport: [
      {
        q: "How do you handle an upset or demanding customer over a call or ticket?",
        guidance: "Use the HEAT framework: Hear them out, Empathize, Apologize for inconvenience, Take action.",
        sampleSnippet: "'I remain calm, listen without interrupting, acknowledge their frustration empathetically, and clearly outline the immediate steps I am taking to resolve their issue.'"
      }
    ]
  };

  return (
    <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 flex flex-col gap-12">
      
      {/* Title Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold text-[#C99100] uppercase tracking-wider">
          Practical Coaching & Mock Sessions
        </span>
        <h1 className="font-serif-heading font-extrabold text-3xl sm:text-5xl text-[#0F4D25] mt-1 mb-3">
          Interview Preparation
        </h1>
        <p className="text-sm text-[#665F56] leading-relaxed">
          Prepare for HR, technical, and customer-support interview rounds with structured frameworks, mock interviews, and personalized feedback.
        </p>

        <div className="mt-6">
          <button
            onClick={() => onOpenBookModal('Interview Preparation')}
            className="px-6 py-3 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-md transition-all inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#D9A400]" />
            <span>Book Interview Preparation Session</span>
          </button>
        </div>
      </div>

      {/* Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {pillars.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-6 card-hover flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#F7F2EA] flex items-center justify-center text-[#176B32] mb-3">
                <UserCheck className="w-5 h-5 text-[#C99100]" />
              </div>
              <h3 className="font-serif-heading font-bold text-base text-[#0F4D25] mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-[#665F56] leading-relaxed">
                {item.desc}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E3D7C8]/60 flex items-center gap-1.5 text-xs font-semibold text-[#176B32]">
              <CheckCircle2 className="w-4 h-4 text-[#176B32]" />
              <span>Coaching Module</span>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Sample Interview Question Cards */}
      <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 sm:p-10 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E3D7C8]">
          <div>
            <h2 className="font-serif-heading font-bold text-2xl text-[#0F4D25]">
              Sample Interview Questions & Answering Frameworks
            </h2>
            <p className="text-xs text-[#665F56] mt-1">
              Review common questions prepared by Career Advisor Consultancy mentors.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex bg-[#F7F2EA] p-1 rounded-xl border border-[#E3D7C8] w-fit">
            <button
              onClick={() => { setSelectedCategory('HR'); setOpenCardIndex(0); }}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                selectedCategory === 'HR' ? 'bg-[#176B32] text-[#FFFDF9]' : 'text-[#665F56]'
              }`}
            >
              HR Questions
            </button>
            <button
              onClick={() => { setSelectedCategory('Technical'); setOpenCardIndex(0); }}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                selectedCategory === 'Technical' ? 'bg-[#176B32] text-[#FFFDF9]' : 'text-[#665F56]'
              }`}
            >
              Technical
            </button>
            <button
              onClick={() => { setSelectedCategory('CustomerSupport'); setOpenCardIndex(0); }}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                selectedCategory === 'CustomerSupport' ? 'bg-[#176B32] text-[#FFFDF9]' : 'text-[#665F56]'
              }`}
            >
              Customer Support
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          {sampleQuestions[selectedCategory].map((item, idx) => {
            const isOpen = openCardIndex === idx;
            return (
              <div
                key={idx}
                className="border border-[#E3D7C8] rounded-2xl overflow-hidden bg-[#F7F2EA]/40"
              >
                <button
                  onClick={() => setOpenCardIndex(isOpen ? null : idx)}
                  className="w-full text-left p-4 font-serif-heading font-bold text-sm text-[#0F4D25] flex items-center justify-between gap-4 bg-[#FFFDF9]"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#176B32] text-[#FFFDF9] text-xs font-bold flex items-center justify-center shrink-0">
                      Q{idx + 1}
                    </span>
                    <span>{item.q}</span>
                  </div>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-[#C99100]" /> : <ChevronDown className="w-4 h-4 text-[#665F56]" />}
                </button>

                {isOpen && (
                  <div className="p-4 flex flex-col gap-3 text-xs text-[#243127] border-t border-[#E3D7C8]">
                    <div className="bg-[#FFFDF9] p-3 rounded-xl border border-[#E3D7C8]">
                      <span className="font-bold text-[#176B32]">Recommended Answering Strategy: </span>
                      <p className="mt-1 text-[#665F56]">{item.guidance}</p>
                    </div>

                    <div className="bg-[#176B32]/5 p-3 rounded-xl border border-[#176B32]/20 italic text-[#0F4D25]">
                      <span className="font-bold not-italic text-[#C99100]">Sample Answer Snippet: </span>
                      {item.sampleSnippet}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
