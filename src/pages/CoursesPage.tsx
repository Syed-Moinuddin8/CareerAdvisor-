import React, { useState } from 'react';
import { PageId } from '../types';
import { getCourses } from '../data/store';
import { BookOpen, Sparkles, Clock, ShieldCheck, UserCheck, ArrowRight } from 'lucide-react';

interface CoursesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBookModal: (serviceName?: string) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({ onNavigate, onOpenBookModal }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const courses = getCourses();

  const categories = ['All', 'Cyber Security', 'Programming', 'Web Development', 'Software Development'];

  const filteredCourses = activeCategory === 'All'
    ? courses
    : courses.filter(c => c.category === activeCategory);

  return (
    <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 flex flex-col gap-10">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold text-[#C99100] uppercase tracking-wider">
          Job-Ready Skill Development
        </span>
        <h1 className="font-serif-heading font-extrabold text-3xl sm:text-5xl text-[#0F4D25] mt-1 mb-3">
          Skill Development Courses
        </h1>
        <p className="text-sm text-[#665F56] leading-relaxed">
          Master in-demand technologies with structured syllabus, practical exercises, and placement-focused learning paths.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              activeCategory === cat
                ? 'bg-[#176B32] text-[#FFFDF9] border-[#176B32] shadow-xs'
                : 'bg-[#FFFDF9] text-[#665F56] border-[#E3D7C8] hover:bg-[#F7F2EA]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 sm:p-8 card-hover flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-bold text-[#176B32] uppercase tracking-wider bg-[#F7F2EA] px-3 py-1 rounded-full border border-[#E3D7C8]">
                  {course.category}
                </span>
                <span className="text-xs font-semibold text-[#665F56] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#C99100]" />
                  <span>{course.duration}</span>
                </span>
              </div>

              <h2 className="font-serif-heading font-bold text-xl text-[#0F4D25] mb-2">
                {course.title}
              </h2>

              <p className="text-xs text-[#665F56] leading-relaxed mb-4">
                {course.description}
              </p>

              {/* Badges */}
              <div className="grid grid-cols-2 gap-2 mb-4 text-[11px] text-[#243127]">
                <div className="bg-[#F7F2EA] p-2 rounded-lg border border-[#E3D7C8]">
                  <span className="text-[#665F56] block text-[10px]">Level & Mode:</span>
                  <span className="font-semibold">{course.level} • {course.mode}</span>
                </div>
                <div className="bg-[#F7F2EA] p-2 rounded-lg border border-[#E3D7C8]">
                  <span className="text-[#665F56] block text-[10px]">Batches & Schedule:</span>
                  <span className="font-semibold">{course.feesPlaceholder || 'Enquire at Office'}</span>
                </div>
              </div>

              {/* Topics List */}
              <div className="mb-6">
                <h4 className="text-xs font-bold text-[#176B32] mb-2 uppercase tracking-wider">
                  Key Modules Covered:
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#665F56]">
                  {course.topics.slice(0, 4).map((topic, tidx) => (
                    <li key={tidx} className="flex items-start gap-1.5">
                      <span className="text-[#C99100] font-bold">•</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E3D7C8]/60 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-[11px] text-[#665F56] italic">
                {course.careerRelevance}
              </div>

              <button
                onClick={() => onOpenBookModal(`${course.title} Course Enquiry`)}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-xs transition-colors shrink-0 flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D9A400]" />
                <span>Enquire Course</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
