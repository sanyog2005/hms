import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserPlus, Fingerprint, Upload, MapPin, 
  User, Phone, Calendar, Mail, 
  CheckCircle2, ArrowLeft, Save, ShieldCheck,
  FileText, CreditCard, Heart, Info
} from 'lucide-react';

// --- Sub-Components ---

const FormSection = ({ title, icon: Icon, children }) => (
  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
      <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
        <Icon size={18} />
      </div>
      <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider">{title}</h3>
    </div>
    <div className="p-6">
      {children}
    </div>
  </div>
);

const InputWrapper = ({ label, required, children }) => (
  <div className="space-y-1.5">
    <label className="text-sm font-semibold text-slate-700">
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
    {children}
  </div>
);

// --- Main Registration Component ---

const PatientRegistration = () => {
  const [uhid, setUhid] = useState('UHID-2026-XXXX');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Function to simulate UHID Generation
  const generateUHID = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const randomId = Math.floor(100000 + Math.random() * 900000);
      setUhid(`UHID-2026-${randomId}`);
      setIsGenerating(false);
    }, 800);
  };

  if (isSaved) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-md border border-slate-100"
        >
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Registration Successful</h2>
          <p className="text-slate-500 mb-8">Patient has been registered and UHID has been synchronized with the central database.</p>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-8">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Assigned UHID</p>
            <p className="text-xl font-mono font-bold text-indigo-600">{uhid}</p>
          </div>
          <button 
            onClick={() => setIsSaved(false)}
            className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
          >
            Register Another Patient
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-5xl mx-auto">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">New Patient Onboarding</h1>
          <p className="text-slate-500 text-sm mt-1">Create unique health records and generate patient identifiers.</p>
        </div>
        <button className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors text-slate-600 flex items-center gap-2 text-sm font-medium shadow-sm">
          <ArrowLeft size={18}/> Back to Reception
        </button>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT & CENTER: Form Content */}
        <div className="lg:col-span-2">
          
          {/* Section 1: Basic Identity */}
          <FormSection title="Basic Identity" icon={User}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputWrapper label="Full Name" required>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="text" placeholder="e.g. John Doe" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all" />
                </div>
              </InputWrapper>
              
              <InputWrapper label="Contact Number" required>
                <div className="relative">
                  <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="tel" placeholder="+91 XXX-XXX-XXXX" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all" />
                </div>
              </InputWrapper>

              <InputWrapper label="Email Address">
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="email" placeholder="john@example.com" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all" />
                </div>
              </InputWrapper>

              <InputWrapper label="Date of Birth" required>
                <div className="relative">
                  <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="date" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all" />
                </div>
              </InputWrapper>
            </div>
          </FormSection>

          {/* Section 2: Demographics */}
          <FormSection title="Demographics & Location" icon={MapPin}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <InputWrapper label="Gender" required>
                <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm appearance-none cursor-pointer">
                  <option>Select Gender</option><option>Male</option><option>Female</option><option>Other</option>
                </select>
              </InputWrapper>
              <InputWrapper label="Marital Status">
                <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm appearance-none cursor-pointer">
                  <option>Single</option><option>Married</option><option>Divorced</option><option>Widowed</option>
                </select>
              </InputWrapper>
            </div>
            <InputWrapper label="Residential Address" required>
              <textarea rows="3" placeholder="Street, Building, Apartment No." className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all resize-none"></textarea>
            </InputWrapper>
          </FormSection>

          {/* Section 3: Identity Upload */}
          <FormSection title="Identity Verification" icon={CreditCard}>
            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group">
              <div className="p-4 bg-white rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                <Upload size={24} className="text-indigo-500" />
              </div>
              <p className="text-sm font-bold text-slate-700">Upload Identity Proof (Aadhar, PAN, Passport)</p>
              <p className="text-xs text-slate-400 mt-1">Maximum file size: 5MB (PDF, JPG, PNG)</p>
            </div>
          </FormSection>

        </div>

        {/* RIGHT PANEL: UHID Generator & Finalize */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* UHID Card */}
          <div className="bg-indigo-900 rounded-3xl p-6 text-white shadow-xl shadow-indigo-200 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-6">
                <div className="p-2 bg-indigo-500/30 rounded-lg">
                  <Fingerprint size={20} className="text-indigo-200" />
                </div>
                <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded-md border border-emerald-500/30">System Generated</span>
              </div>
              
              <p className="text-indigo-200 text-xs font-semibold uppercase tracking-widest mb-2">Unique Health ID (UHID)</p>
              <motion.h2 
                key={uhid}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-mono font-black mb-8"
              >
                {uhid}
              </motion.h2>

              <button 
                onClick={generateUHID}
                disabled={isGenerating}
                className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                {isGenerating ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <RotateCcw size={14}/>}
                {uhid.includes('XXXX') ? 'Generate UHID' : 'Regenerate ID'}
              </button>
            </div>
            
            {/* Background Decor */}
            <div className="absolute -bottom-10 -right-10 opacity-10">
              <ShieldCheck size={200} />
            </div>
          </div>

          {/* Guidelines */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-4">
              <Info size={16} className="text-blue-500" /> Registration Guidelines
            </h4>
            <ul className="space-y-3">
              {[
                "Ensure all mandatory fields (*) are accurate.",
                "Verify the contact number for OTP services.",
                "Upload a clear copy of the Government ID.",
                "The UHID must be assigned before saving."
              ].map((text, i) => (
                <li key={i} className="flex gap-3 text-xs text-slate-500 leading-relaxed">
                  <div className="w-1 h-1 rounded-full bg-slate-300 mt-1.5 shrink-0"></div>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button 
              onClick={() => setIsSaved(true)}
              disabled={uhid.includes('XXXX')}
              className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={20} /> Finalize Registration
            </button>
            <button className="w-full py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all">
              Discard Draft
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

// Simple Icon for regeneration
const RotateCcw = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
);

export default PatientRegistration;