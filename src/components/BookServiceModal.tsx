import React, { useState } from 'react';
import { saveServiceBooking } from '../data/store';
import { X, Sparkles, CheckCircle, Calendar, Clock } from 'lucide-react';

interface BookServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export const BookServiceModal: React.FC<BookServiceModalProps> = ({
  isOpen,
  onClose,
  defaultService = 'Career Guidance'
}) => {
  const [serviceName, setServiceName] = useState(defaultService);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('11:00 AM');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [requirements, setRequirements] = useState('');
  const [submittedBooking, setSubmittedBooking] = useState<{ id: string } | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !email || !preferredDate) return;

    const res = saveServiceBooking({
      serviceName,
      preferredDate,
      preferredTime,
      fullName,
      phone,
      email,
      additionalRequirements: requirements
    });

    setSubmittedBooking({ id: res.id });
  };

  const handleReset = () => {
    setSubmittedBooking(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setRequirements('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-[#FFFDF9] border border-[#E3D7C8] rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#176B32] text-[#FFFDF9] p-5 flex items-center justify-between border-b border-[#0F4D25]">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#D9A400]" />
            <div>
              <h3 className="font-serif-heading font-bold text-lg leading-tight">
                Book a Career Service
              </h3>
              <p className="text-xs text-[#F7F2EA]/80">
                Career Advisor Consultancy Guidance Team
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#F7F2EA]/80 hover:text-[#FFFDF9] hover:bg-[#0F4D25]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedBooking ? (
            <div className="text-center py-6 flex flex-col items-center gap-4 animate-in zoom-in-95 duration-200">
              <div className="w-14 h-14 bg-[#176B32]/10 rounded-full flex items-center justify-center text-[#176B32]">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div>
                <h4 className="font-serif-heading font-bold text-xl text-[#176B32]">
                  Service Booking Requested!
                </h4>
                <p className="text-xs text-[#665F56] mt-1 max-w-sm">
                  Thank you for reaching out to Career Advisor Consultancy. Our team will contact you shortly to confirm your session.
                </p>
              </div>

              <div className="bg-[#F7F2EA] border border-[#E3D7C8] p-3.5 rounded-xl w-full max-w-xs text-left text-xs text-[#243127]">
                <div className="flex justify-between py-1 border-b border-[#E3D7C8]/60">
                  <span className="text-[#665F56]">Booking ID:</span>
                  <span className="font-bold text-[#176B32]">{submittedBooking.id}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E3D7C8]/60">
                  <span className="text-[#665F56]">Service:</span>
                  <span className="font-semibold">{serviceName}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#665F56]">Schedule:</span>
                  <span>{preferredDate} at {preferredTime}</span>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="mt-2 px-6 py-2.5 bg-[#176B32] text-[#FFFDF9] font-bold text-xs rounded-xl shadow-sm hover:bg-[#0F4D25] transition-all"
              >
                Close & Return to Site
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs text-[#243127]">
              <div>
                <label className="block font-semibold mb-1 text-[#243127]">
                  Select Career Service <span className="text-red-600">*</span>
                </label>
                <select
                  value={serviceName}
                  onChange={(e) => setServiceName(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none font-medium"
                >
                  <option value="Career Guidance">Career Guidance & Planning Session</option>
                  <option value="ATS Resume Building">ATS Resume Building & Restructuring</option>
                  <option value="Resume Guidance">Resume Building Guidance</option>
                  <option value="Interview Preparation">HR & Technical Interview Preparation</option>
                  <option value="GD Preparation">Group Discussion (GD) Preparation</option>
                  <option value="Cyber Security Course">Cyber Security Course Enquiry</option>
                  <option value="Programming Course">Programming Language Course Enquiry</option>
                  <option value="Job Referral Assistance">Job Referral & Opportunity Assistance</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Preferred Date <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Preferred Slot
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none"
                  >
                    <option value="10:00 AM">10:00 AM - Morning</option>
                    <option value="11:30 AM">11:30 AM - Morning</option>
                    <option value="02:30 PM">02:30 PM - Afternoon</option>
                    <option value="05:00 PM">05:00 PM - Evening</option>
                    <option value="07:00 PM">07:00 PM - Evening</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ananya Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#243127]">
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#243127]">
                  Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#243127]">
                  Specific Career Goals or Questions
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe your current qualification, target job role, or guidance requirements..."
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F2EA] border border-[#E3D7C8] rounded-xl focus:ring-2 focus:ring-[#176B32] outline-none resize-none"
                ></textarea>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-[#E3D7C8]/60 mt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-transparent text-[#665F56] hover:bg-[#F7F2EA] rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#176B32] hover:bg-[#0F4D25] text-[#FFFDF9] font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5"
                >
                  <span>Request Service</span>
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
