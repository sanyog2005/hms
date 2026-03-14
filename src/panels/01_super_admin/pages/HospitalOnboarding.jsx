import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building, MapPin, UserCheck, Stethoscope, 
  Check, ChevronRight, ChevronLeft, Upload, 
  AlertCircle, ShieldCheck, Save
} from 'lucide-react';

// --- Step Components ---

const Step1Organization = ({ data, onChange }) => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="md:col-span-2 flex items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:bg-gray-50 transition cursor-pointer group">
        <div className="text-center">
          <div className="bg-indigo-50 p-3 rounded-full inline-block mb-3 group-hover:scale-110 transition-transform">
            <Upload className="text-indigo-600" size={24} />
          </div>
          <p className="text-sm font-medium text-gray-700">Upload Hospital Logo</p>
          <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Hospital Name <span className="text-red-500">*</span></label>
        <input 
          type="text" 
          value={data.name} 
          onChange={(e) => onChange('name', e.target.value)}
          placeholder="e.g. Apollo City Center" 
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" 
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">License Number <span className="text-red-500">*</span></label>
        <input 
          type="text" 
          value={data.license}
          onChange={(e) => onChange('license', e.target.value)}
          placeholder="MED-REG-2024-XXXX" 
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-mono text-sm" 
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Hospital Type</label>
        <select 
          value={data.type}
          onChange={(e) => onChange('type', e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all bg-white"
        >
          <option>General Hospital</option>
          <option>Multi-Specialty</option>
          <option>Clinic / Dispensary</option>
          <option>Trauma Center</option>
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Website URL</label>
        <div className="relative">
           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">https://</span>
           <input 
             type="text" 
             value={data.website}
             onChange={(e) => onChange('website', e.target.value)}
             className="w-full pl-16 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" 
           />
        </div>
      </div>
    </div>
  </div>
);

const Step2Location = ({ data, onChange }) => (
  <div className="space-y-6">
    <div className="space-y-1">
      <label className="text-sm font-semibold text-gray-700">Street Address</label>
      <textarea 
        rows="3" 
        value={data.address}
        onChange={(e) => onChange('address', e.target.value)}
        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all resize-none"
      />
    </div>

    <div className="grid grid-cols-2 gap-6">
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">City</label>
        <input 
          type="text" 
          value={data.city}
          onChange={(e) => onChange('city', e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" 
        />
      </div>
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">State / Province</label>
        <input 
          type="text" 
          value={data.state}
          onChange={(e) => onChange('state', e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" 
        />
      </div>
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Postal Code</label>
        <input 
          type="text" 
          value={data.zip}
          onChange={(e) => onChange('zip', e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" 
        />
      </div>
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Timezone</label>
        <select 
          value={data.timezone}
          onChange={(e) => onChange('timezone', e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all bg-white"
        >
          <option>(GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi</option>
          <option>(GMT+00:00) UTC</option>
          <option>(GMT-05:00) Eastern Time (US & Canada)</option>
        </select>
      </div>
    </div>
  </div>
);

const Step3Infrastructure = ({ data, onChange }) => (
  <div className="space-y-6">
    <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-start gap-3">
      <Stethoscope className="text-blue-600 mt-0.5" size={20} />
      <div>
        <h4 className="text-sm font-bold text-blue-900">Resource Planning</h4>
        <p className="text-xs text-blue-700 mt-1">These settings help initialize the bed management and ward modules automatically.</p>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Total Bed Capacity</label>
        <input 
          type="number" 
          value={data.capacity}
          onChange={(e) => onChange('capacity', e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" 
        />
      </div>
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Number of OTs</label>
        <input 
          type="number" 
          value={data.ots}
          onChange={(e) => onChange('ots', e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" 
        />
      </div>
      
      <div className="md:col-span-2 space-y-3">
        <label className="text-sm font-semibold text-gray-700 block">Active Departments</label>
        <div className="flex flex-wrap gap-2">
          {['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Oncology', 'Gynecology'].map(dept => (
            <label key={dept} className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full cursor-pointer hover:border-indigo-300 transition-colors select-none">
              <input type="checkbox" className="text-indigo-600 rounded focus:ring-indigo-500 border-gray-300" />
              <span className="text-sm text-gray-700">{dept}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Step4Admin = ({ data, onChange }) => (
  <div className="space-y-6">
    <div className="text-center mb-6">
      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
        <ShieldCheck className="text-emerald-600" size={32} />
      </div>
      <h3 className="font-bold text-gray-900">Root Administrator</h3>
      <p className="text-sm text-gray-500">This user will have unrestricted access to the entire hospital system.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Admin Full Name</label>
        <input 
          type="text" 
          value={data.adminName}
          onChange={(e) => onChange('adminName', e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" 
        />
      </div>
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Official Email</label>
        <input 
          type="email" 
          value={data.adminEmail}
          onChange={(e) => onChange('adminEmail', e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" 
        />
      </div>
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Mobile Number</label>
        <input 
          type="tel" 
          value={data.adminPhone}
          onChange={(e) => onChange('adminPhone', e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" 
        />
      </div>
      <div className="space-y-1">
        <label className="text-sm font-semibold text-gray-700">Assign Temporary Password</label>
        <input 
          type="password" 
          value={data.adminPass}
          onChange={(e) => onChange('adminPass', e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" 
        />
      </div>
    </div>
  </div>
);

// --- Main Component ---

const HospitalOnboarding = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', license: '', type: 'General Hospital', website: '',
    address: '', city: '', state: '', zip: '', timezone: '(GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi',
    capacity: '', ots: '',
    adminName: '', adminEmail: '', adminPhone: '', adminPass: ''
  });

  const STEPS = [
    { id: 1, title: 'Organization', icon: Building, desc: 'Basic details & licensing' },
    { id: 2, title: 'Location', icon: MapPin, desc: 'Address & geography' },
    { id: 3, title: 'Facilities', icon: Stethoscope, desc: 'Capacity & depts' },
    { id: 4, title: 'Super Admin', icon: UserCheck, desc: 'Root access setup' },
  ];

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="min-h-screen bg-slate-50 p-6 flex items-center justify-center font-sans">
      
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        
        {/* --- LEFT PANEL: Stepper Navigation --- */}
        <div className="w-full md:w-80 bg-slate-900 p-8 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Decorative Circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-600 rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-600 rounded-full blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>

          <div className="relative z-10">
            <h1 className="text-2xl font-bold mb-2">Hospital Onboarding</h1>
            <p className="text-slate-400 text-sm mb-12">Setup your facility profile to get started with the HMS platform.</p>

            <div className="space-y-8">
              {STEPS.map((step, index) => {
                const isActive = step.id === currentStep;
                const isCompleted = step.id < currentStep;

                return (
                  <div key={step.id} className="flex items-start gap-4 group">
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center border-2 shrink-0 transition-all duration-300
                      ${isActive ? 'bg-indigo-600 border-indigo-600 text-white scale-110' : 
                        isCompleted ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-600 text-slate-500 bg-transparent'}
                    `}>
                      {isCompleted ? <Check size={20} /> : <step.icon size={20} />}
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold transition-colors ${isActive ? 'text-white' : isCompleted ? 'text-emerald-400' : 'text-slate-500'}`}>
                        {step.title}
                      </h4>
                      <p className={`text-xs transition-colors ${isActive ? 'text-slate-300' : 'text-slate-600'}`}>{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 text-xs text-slate-500 text-center">
            HMS Platform v2.4.0
          </div>
        </div>

        {/* --- RIGHT PANEL: Form Content --- */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-white">
            <h2 className="text-xl font-bold text-gray-800">Step {currentStep}: {STEPS[currentStep-1].title}</h2>
            <div className="text-sm font-medium text-gray-500">
              Completion: <span className="text-indigo-600">{Math.round(((currentStep-1)/4)*100)}%</span>
            </div>
          </div>

          {/* Scrollable Form Area */}
          <div className="flex-1 p-8 overflow-y-auto bg-gray-50/30">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {currentStep === 1 && <Step1Organization data={formData} onChange={updateField} />}
                {currentStep === 2 && <Step2Location data={formData} onChange={updateField} />}
                {currentStep === 3 && <Step3Infrastructure data={formData} onChange={updateField} />}
                {currentStep === 4 && <Step4Admin data={formData} onChange={updateField} />}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-gray-100 bg-white flex justify-between items-center">
            <button 
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${currentStep === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <ChevronLeft size={18} /> Back
            </button>

            {currentStep < 4 ? (
              <button 
                onClick={nextStep}
                className="flex items-center gap-2 px-8 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 font-medium"
              >
                Next Step <ChevronRight size={18} />
              </button>
            ) : (
              <button 
                className="flex items-center gap-2 px-8 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 font-medium"
              >
                <Save size={18} /> Complete Onboarding
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default HospitalOnboarding;