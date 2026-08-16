import React from 'react';
import { PageId } from '../types';
import { Users, Sparkles, CheckCircle2, MessageSquare, ShieldCheck, ArrowRight, BookOpen } from 'lucide-react';

interface GDPrepPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBookModal: (serviceName?: string) => void;
}

export const GDPrepPage: React.FC<GDPrepPageProps> = ({ onNavigate, onOpenBookModal }) => {
  const gdModules = [
    { title: 'What is a Group Discussion?', desc: 'A formal assessment where 8-12 candidates discuss a given topic to evaluate communication, logical thinking, and team dynamics.' },
    { title: 'Why GD Skills Matter', desc: 'Recruiters use GDs as elimination rounds to test how effectively you collaborate, listen, and articulate ideas under pressure.' },
    { title: 'How to Introduce a Topic', desc: 'Frame the topic clearly, define scope, avoid giving extreme personal opinions early, and invite others into the conversation.' },
    { title: 'How to Present Your Opinion', desc: 'Use structured facts and bullet points: "I agree with the core premise because of 2 main reasons..."' },
    { title: 'How to Disagree Professionally', desc: 'Phrases like: "That is a valid perspective, however, another crucial aspect to consider is..."' },
    { title: 'Leadership & Inclusivity Skills', desc: 'Bringing silent members into the discussion and summarizing key consensus points at regular intervals.' },
    { title: 'Active Listening Skills', desc: 'Taking brief notes, nodding appropriately, and building upon points raised by previous speakers.' },
    { title: 'Body Language & Posture', desc: 'Maintaining open posture, eye contact across the entire circle, and avoiding aggressive hand gestures or interruptions.' }
  ];

  const commonTopics = [
    'Artificial Intelligence vs Human Jobs: Threat or Opportunity?',
    'Remote Work vs Office Work: Impact on Organizational Productivity',
    'Is Higher Education Essential for Startup Success?',
    'Cyber Security and Data Privacy in the Era of Digital Finance',
    'Cashless Economy in India: Benefits and Structural Challenges'
  ];

  return (
    <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 flex flex-col gap-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold text-[#C99100] uppercase tracking-wider">
          Communication & Team Assessment
        </span>
        <h1 className="font-serif-heading font-extrabold text-3xl sm:text-5xl text-[#0F4D25] mt-1 mb-3">
          Master Group Discussions With Confidence
        </h1>
        <p className="text-sm text-[#665F56] leading-relaxed">
          Learn how to initiate, present opinions logically, manage disagreements gracefully, and stand out in GD rounds conducted by top MNC recruiters.
        </p>

        <div className="mt-6">
          <button
            onClick={() => onOpenBookModal('GD Preparation')}
            className="px-6 py-3 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-md transition-all inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#D9A400]" />
            <span>Start GD Preparation</span>
          </button>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {gdModules.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-6 card-hover flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#F7F2EA] flex items-center justify-center text-[#176B32] mb-3">
                <Users className="w-5 h-5 text-[#C99100]" />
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
              <span>Skill Module</span>
            </div>
          </div>
        ))}
      </div>

      {/* Common GD Topics Card */}
      <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 pb-4 border-b border-[#E3D7C8]">
          <BookOpen className="w-5 h-5 text-[#C99100]" />
          <h2 className="font-serif-heading font-bold text-xl text-[#0F4D25]">
            Frequently Discussed GD Topics in Campus Drives
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {commonTopics.map((topic, idx) => (
            <div
              key={idx}
              className="p-4 bg-[#F7F2EA] border border-[#E3D7C8] rounded-2xl flex items-start gap-3"
            >
              <span className="w-6 h-6 rounded-full bg-[#176B32] text-[#FFFDF9] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <p className="text-xs font-semibold text-[#243127] leading-relaxed">
                {topic}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
