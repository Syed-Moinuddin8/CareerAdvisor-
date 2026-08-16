import React from 'react';
import { PageId } from '../types';
import { INITIAL_SERVICES } from '../data/initialData';
import { ArrowRight, CheckCircle, Sparkles } from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBookModal: (serviceName?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate, onOpenBookModal }) => {
  return (
    <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 flex flex-col gap-12">
      
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold text-[#C99100] uppercase tracking-wider">
          Career Development Solutions
        </span>
        <h1 className="font-serif-heading font-extrabold text-3xl sm:text-5xl text-[#0F4D25] mt-1 mb-3">
          Our Career Services
        </h1>
        <p className="text-sm text-[#665F56] leading-relaxed">
          Comprehensive services designed to take you from resume preparation and skill training to interview confidence and recruitment opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {INITIAL_SERVICES.map((service, idx) => (
          <div
            key={service.id}
            className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl p-6 card-hover flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="w-8 h-8 rounded-full bg-[#176B32] text-[#FFFDF9] text-xs font-bold flex items-center justify-center">
                  0{idx + 1}
                </span>
                <span className="text-[10px] font-bold text-[#C99100] uppercase tracking-wider bg-[#F7F2EA] px-2.5 py-1 rounded-md border border-[#E3D7C8]">
                  Core Service
                </span>
              </div>

              <h3 className="font-serif-heading font-bold text-xl text-[#0F4D25] mb-2">
                {service.title}
              </h3>
              <p className="text-xs text-[#665F56] leading-relaxed mb-6">
                {service.description}
              </p>
            </div>

            <div className="pt-4 border-t border-[#E3D7C8]/60 flex flex-col gap-2">
              <button
                onClick={() => onNavigate(service.pageId)}
                className="w-full py-2.5 bg-[#F7F2EA] hover:bg-[#E3D7C8]/50 text-[#176B32] text-xs font-bold rounded-xl border border-[#E3D7C8] flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>View Full Details</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C99100]" />
              </button>

              <button
                onClick={() => onOpenBookModal(service.title)}
                className="w-full py-2.5 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D9A400]" />
                <span>Book This Service</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
