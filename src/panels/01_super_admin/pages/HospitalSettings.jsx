import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Image as ImageIcon, Layers, Stethoscope, 
  ShieldCheck, Receipt, Globe, Upload, Save, Plus, 
  Trash2, Mail, Phone, MapPin
} from 'lucide-react';

// --- Configuration ---
const SETTINGS_TABS = [
  { id: 'profile', label: 'Hospital Profile', icon: Building2, desc: 'Basic information and contact details' },
  { id: 'branding', label: 'Logo & Branding', icon: ImageIcon, desc: 'Visual identity and color schemes' },
  { id: 'departments', label: 'Departments', icon: Layers, desc: 'Manage hospital wings and units' },
  { id: 'specializations', label: 'Specializations', icon: Stethoscope, desc: 'Medical fields and expertise' },
  { id: 'insurance', label: 'Insurance Partners', icon: ShieldCheck, desc: 'Supported providers and TPAs' },
  { id: 'tax', label: 'Tax Settings', icon: Receipt, desc: 'GST, VAT, and billing configurations' },
  { id: 'localization', label: 'Currency & Locale', icon: Globe, desc: 'Regional settings and timezones' },
];

// --- Tab Components ---

const ProfileSettings = () => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Hospital Name</label>
        <div className="relative">
          <Building2 size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" defaultValue="City General Hospital" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm" />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Registration Number</label>
        <input type="text" defaultValue="REG-2023-9842" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Official Email</label>
        <div className="relative">
          <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="email" defaultValue="admin@citygeneral.com" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm" />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Contact Number</label>
        <div className="relative">
          <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" defaultValue="+1 (555) 123-4567" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm" />
        </div>
      </div>
      <div className="md:col-span-2 space-y-2">
        <label className="text-sm font-semibold text-slate-700">Complete Address</label>
        <div className="relative">
          <MapPin size={18} className="absolute left-3 top-4 text-slate-400" />
          <textarea rows="3" defaultValue="124 Healthway Drive, Medical District, NY 10001" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm resize-none"></textarea>
        </div>
      </div>
    </div>
  </motion.div>
);

const BrandingSettings = () => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
    <div>
      <label className="text-sm font-semibold text-slate-700 block mb-3">Hospital Logo</label>
      <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group">
        <div className="p-4 bg-white rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
          <Upload size={24} className="text-indigo-500" />
        </div>
        <p className="text-sm font-medium text-slate-700">Click to upload or drag and drop</p>
        <p className="text-xs text-slate-400 mt-1">SVG, PNG, JPG or GIF (max. 2MB)</p>
      </div>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label className="text-sm font-semibold text-slate-700 block mb-2">Primary Theme Color</label>
        <div className="flex items-center gap-3">
          <input type="color" defaultValue="#4f46e5" className="w-12 h-12 rounded cursor-pointer border-0 p-0" />
          <input type="text" defaultValue="#4F46E5" className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
        </div>
      </div>
      <div>
        <label className="text-sm font-semibold text-slate-700 block mb-2">Secondary Theme Color</label>
        <div className="flex items-center gap-3">
          <input type="color" defaultValue="#10b981" className="w-12 h-12 rounded cursor-pointer border-0 p-0" />
          <input type="text" defaultValue="#10B981" className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
        </div>
      </div>
    </div>
  </motion.div>
);

const GenericListSettings = ({ title, placeholder, items }) => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
    <div className="flex gap-3">
      <input type="text" placeholder={placeholder} className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm" />
      <button className="px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-sm">
        <Plus size={18} /> Add New
      </button>
    </div>
    
    <div className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm">
      {items.map((item, idx) => (
        <div key={idx} className="flex justify-between items-center p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors last:border-0">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            <span className="font-medium text-slate-700 text-sm">{item}</span>
          </div>
          <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  </motion.div>
);

const LocalizationSettings = () => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Base Currency</label>
        <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm appearance-none cursor-pointer">
          <option>USD ($) - US Dollar</option>
          <option>EUR (€) - Euro</option>
          <option>GBP (£) - British Pound</option>
          <option>INR (₹) - Indian Rupee</option>
        </select>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">System Timezone</label>
        <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm appearance-none cursor-pointer">
          <option>(UTC -05:00) Eastern Time (US & Canada)</option>
          <option>(UTC +00:00) Greenwich Mean Time</option>
          <option>(UTC +05:30) Indian Standard Time</option>
          <option>(UTC +08:00) Beijing, Singapore</option>
        </select>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Date Format</label>
        <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-sm appearance-none cursor-pointer">
          <option>MM/DD/YYYY (12/31/2024)</option>
          <option>DD/MM/YYYY (31/12/2024)</option>
          <option>YYYY-MM-DD (2024-12-31)</option>
        </select>
      </div>
    </div>
  </motion.div>
);

// --- Main Settings Component ---

const HospitalSettings = () => {
  const [activeTab, setActiveTab] = useState('profile');

  // Dynamic Content Renderer
  const renderContent = () => {
    switch(activeTab) {
      case 'profile': return <ProfileSettings />;
      case 'branding': return <BrandingSettings />;
      case 'departments': return <GenericListSettings title="Departments" placeholder="e.g., Cardiology, Neurology" items={['Emergency (ER)', 'Cardiology', 'Pediatrics', 'Oncology', 'Neurology']} />;
      case 'specializations': return <GenericListSettings title="Specializations" placeholder="e.g., Anesthesiology" items={['Orthopedic Surgery', 'Dermatology', 'Psychiatry', 'General Surgery']} />;
      case 'insurance': return <GenericListSettings title="Insurance Partners" placeholder="e.g., Blue Cross Blue Shield" items={['Medicare', 'Blue Cross Blue Shield', 'UnitedHealth Group', 'Aetna']} />;
      case 'tax': return <GenericListSettings title="Tax Rules" placeholder="e.g., Service Tax 15%" items={['Standard GST (18%)', 'Medical Supplies Exemption (0%)', 'Consultation Tax (5%)']} />;
      case 'localization': return <LocalizationSettings />;
      default: return <ProfileSettings />;
    }
  };

  const activeTabData = SETTINGS_TABS.find(t => t.id === activeTab);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Hospital Settings</h1>
        <p className="text-slate-500 text-sm mt-1">Manage system configurations, billing details, and hospital preferences.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* SIDEBAR NAVIGATION */}
        <div className="w-full lg:w-72 flex-shrink-0 space-y-2">
          {SETTINGS_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 p-4 rounded-2xl transition-all duration-200 text-left ${
                  isActive 
                    ? 'bg-indigo-600 shadow-md shadow-indigo-200 text-white' 
                    : 'bg-white hover:bg-indigo-50 text-slate-600 border border-slate-100 hover:border-indigo-100'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-indigo-100' : 'text-slate-400'} />
                <div>
                  <h3 className={`font-semibold text-sm ${isActive ? 'text-white' : 'text-slate-800'}`}>
                    {tab.label}
                  </h3>
                  <p className={`text-xs mt-0.5 ${isActive ? 'text-indigo-200' : 'text-slate-500'}`}>
                    {tab.desc}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col min-h-[500px]">
            
            {/* Content Header */}
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-slate-800">{activeTabData.label}</h2>
                <p className="text-sm text-slate-500 mt-1">{activeTabData.desc}</p>
              </div>
            </div>

            {/* Dynamic Form Area */}
            <div className="p-6 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Content Footer (Save Action) */}
            <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex justify-end gap-3">
              <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-100 transition-colors">
                Discard Changes
              </button>
              <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
                <Save size={18} /> Save Configuration
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default HospitalSettings;