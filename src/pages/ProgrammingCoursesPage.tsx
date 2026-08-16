import React, { useState } from 'react';
import { PageId } from '../types';
import { Code, Sparkles, CheckCircle2, ArrowRight, Terminal, Database, Globe, Layers } from 'lucide-react';

interface ProgrammingCoursesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenBookModal: (serviceName?: string) => void;
}

export const ProgrammingCoursesPage: React.FC<ProgrammingCoursesPageProps> = ({ onNavigate, onOpenBookModal }) => {
  const languages = [
    {
      name: 'Python',
      desc: 'High-level, versatile language widely used in Web Development, Automation, Data Analysis, and AI/ML.',
      topics: ['Variables, Loops & Data Structures', 'Object-Oriented Programming (OOPs)', 'File Handling & Modules', 'Building REST APIs with FastAPI / Flask'],
      targetAudience: 'Beginners, Freshers, aspiring Software Developers & Data Analysts.',
      careerRoles: 'Python Developer, Automation Engineer, Data Trainee.'
    },
    {
      name: 'Java',
      desc: 'Robust, object-oriented language power-housing enterprise applications, banking systems, and Android platforms.',
      topics: ['Core Java Fundamentals', 'Class, Inheritance & Polymorphism', 'Java Collections Framework', 'Spring Boot REST Services'],
      targetAudience: 'Engineering students & developers aiming for MNC enterprise IT roles.',
      careerRoles: 'Java Developer, Backend Engineer, Enterprise Consultant.'
    },
    {
      name: 'JavaScript',
      desc: 'The essential programming language of the modern web for building interactive frontends and full-stack Node.js servers.',
      topics: ['ES6+ Syntax & Async/Await', 'DOM Manipulation & Events', 'Fetch API & JSON Data Handling', 'React Component Architecture Basics'],
      targetAudience: 'Web development enthusiasts and software job seekers.',
      careerRoles: 'Frontend Developer, Web Application Engineer.'
    },
    {
      name: 'SQL & Database Design',
      desc: 'Master Relational Database Systems (RDBMS) to structure, query, filter, and optimize data for applications.',
      topics: ['CREATE, SELECT, INSERT, UPDATE, DELETE', 'Joins (INNER, LEFT, RIGHT)', 'Group By, Having & Aggregations', 'Indexes & Query Optimization'],
      targetAudience: 'All developers, testers, analysts, and IT job seekers.',
      careerRoles: 'Database Associate, SQL Developer, Data Analyst.'
    },
    {
      name: 'HTML5 & CSS3',
      desc: 'The foundational building blocks for web page structure, responsive layouts, forms, and visual styling.',
      topics: ['Semantic HTML Elements', 'CSS Flexbox & Grid Systems', 'Responsive Design Media Queries', 'Forms & UI Components'],
      targetAudience: 'Absolute beginners starting their tech journey.',
      careerRoles: 'UI Web Designer, Frontend Trainee.'
    },
    {
      name: 'C & C++',
      desc: 'Core procedural and object-oriented foundation languages building memory management and algorithmic thinking.',
      topics: ['Pointers & Memory Allocation', 'Structures & Unions', 'Data Structures (Arrays, Linked Lists, Trees)', 'OOP Principles in C++'],
      targetAudience: 'Computer Science students strengthening core programming basics.',
      careerRoles: 'Systems Developer, Software Engineer Associate.'
    }
  ];

  return (
    <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 flex flex-col gap-12">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold text-[#C99100] uppercase tracking-wider">
          Software & Technology Track
        </span>
        <h1 className="font-serif-heading font-extrabold text-3xl sm:text-5xl text-[#0F4D25] mt-1 mb-3">
          Programming Language Courses
        </h1>
        <p className="text-sm text-[#665F56] leading-relaxed">
          Master essential programming languages with hands-on coding exercises, project work, and guidance designed for student placement drives.
        </p>
      </div>

      {/* Languages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {languages.map((lang, idx) => (
          <div
            key={idx}
            className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 sm:p-8 card-hover flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-serif-heading font-bold text-2xl text-[#176B32]">
                  {lang.name}
                </span>
                <Code className="w-6 h-6 text-[#C99100]" />
              </div>

              <p className="text-xs text-[#665F56] leading-relaxed mb-4">
                {lang.desc}
              </p>

              <div className="bg-[#F7F2EA] p-4 rounded-2xl border border-[#E3D7C8] mb-4">
                <h4 className="text-xs font-bold text-[#0F4D25] mb-2 uppercase tracking-wider">
                  Syllabus Highlights:
                </h4>
                <ul className="grid grid-cols-1 gap-1 text-xs text-[#243127]">
                  {lang.topics.map((t, tidx) => (
                    <li key={tidx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#176B32] shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-xs text-[#665F56] flex flex-col gap-1 mb-4">
                <div><strong className="text-[#243127]">Who Should Learn:</strong> {lang.targetAudience}</div>
                <div><strong className="text-[#176B32]">Career Roles:</strong> {lang.careerRoles}</div>
              </div>
            </div>

            <button
              onClick={() => onOpenBookModal(`${lang.name} Programming Course`)}
              className="w-full py-2.5 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D9A400]" />
              <span>Enquire About {lang.name} Course</span>
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};
