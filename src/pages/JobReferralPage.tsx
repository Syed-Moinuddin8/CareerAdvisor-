import React, { useState } from 'react';
import { PageId } from '../types';
import { saveReferralRequest } from '../data/store';
import { Briefcase, Upload, CheckCircle, Sparkles, ShieldCheck, AlertCircle } from 'lucide-react';

interface JobReferralPageProps {
  onNavigate: (page: PageId) => void;
}

export const JobReferralPage: React.FC<JobReferralPageProps> = ({ onNavigate }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [qualification, setQualification] = useState('');
  const [skills, setSkills] = useState('');
  const [experience, setExperience] = useState('Fresh Graduate');
  const [preferredRole, setPreferredRole] = useState('');
  const [preferredLocation, setPreferredLocation] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !preferredRole) return;

    const res = saveReferralRequest({
      fullName,
      email,
      phone,
      qualification: qualification || 'Graduate',
      skills,
      experience,
      preferredRole,
      preferredLocation: preferredLocation || 'Flexible',
      resumeFileName: resumeFile ? resumeFile.name : 'Resume_Attached.pdf'
    });

    setRefId(res.id);
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 py-10 md:py-16 flex flex-col gap-10">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold text-[#C99100] uppercase tracking-wider">
          Employer & Corporate Networks
        </span>
        <h1 className="font-serif-heading font-extrabold text-3xl sm:text-5xl text-[#0F4D25] mt-1 mb-3">
          Get Connected to Relevant Opportunities
        </h1>
        <p className="text-sm text-[#665F56] leading-relaxed">
          Career Advisor Consultancy maintains corporate referral channels with hiring managers and talent acquisition partners. Submit your profile for direct referral consideration.
        </p>
      </div>

      <div className="max-w-2xl mx-auto w-full">
        {submitted ? (
          <div className="bg-[#FFFDF9] border border-[#176B32] rounded-3xl p-8 text-center flex flex-col items-center gap-4 shadow-lg animate-in zoom-in-95">
            <CheckCircle className="w-12 h-12 text-[#176B32]" />
            <h2 className="font-serif-heading font-bold text-2xl text-[#176B32]">
              Referral Request Submitted
            </h2>
            <p className="text-xs text-[#665F56]">
              Your job referral request has been received under Reference ID: <strong className="text-[#176B32]">{refId}</strong>.
            </p>
            <p className="text-xs text-[#665F56]">
              Our corporate relations desk will evaluate your profile against current client openings.
            </p>
            <button
              onClick={() => { setSubmitted(false); setFullName(''); }}
              className="mt-2 px-6 py-2.5 bg-[#176B32] text-[#FFFDF9] font-bold text-xs rounded-xl"
            >
              Submit Another Referral Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-4 text-xs">
            
            <div className="flex items-center gap-2 pb-3 border-b border-[#E3D7C8]">
              <Briefcase className="w-5 h-5 text-[#C99100]" />
              <h2 className="font-serif-heading font-bold text-lg text-[#0F4D25]">
                Job Referral Request Form
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ananya Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="ananya@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Qualification Degree</label>
                <input
                  type="text"
                  placeholder="e.g. B.Tech CS, BCA, MBA"
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1">Primary Skills *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Python, SQL, Networking, Java"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Experience Level</label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl outline-none font-medium"
                >
                  <option value="Fresh Graduate">Fresh Graduate (0 Years)</option>
                  <option value="1 - 2 Years">1 - 2 Years</option>
                  <option value="3+ Years">3+ Years</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Target Preferred Role *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Python Developer / SOC Analyst"
                  value={preferredRole}
                  onChange={(e) => setPreferredRole(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Preferred Job Location</label>
                <input
                  type="text"
                  placeholder="e.g. Bangalore, Hyderabad, Remote"
                  value={preferredLocation}
                  onChange={(e) => setPreferredLocation(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Attach Resume (Optional)</label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => e.target.files && setResumeFile(e.target.files[0])}
                className="w-full p-2 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl text-xs"
              />
            </div>

            {/* MANDATORY PROFESSIONAL DISCLAIMER */}
            <div className="p-3.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl text-[11px] text-[#665F56] flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-[#C99100] shrink-0 mt-0.5" />
              <span>
                <strong>Official Disclaimer:</strong> Job referrals and opportunities are subject to eligibility, employer requirements, and availability. Submission does not guarantee employment or selection.
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#D9A400]" />
              <span>Request Job Referral</span>
            </button>

          </form>
        )}
      </div>

    </div>
  );
};
