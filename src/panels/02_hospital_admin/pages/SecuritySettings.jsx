import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, Eye, FileText, Lock, 
  Siren, Smartphone, Globe, Clock, 
  CheckCircle2, AlertTriangle, Fingerprint,
  ChevronDown, History
} from 'lucide-react';

// --- Sub-Component: Animated Toggle ---
const Toggle = ({ active, onToggle, color = "bg-indigo-600" }) => (
  <div 
    onClick={onToggle}
    className={`
      w-12 h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300
      ${active ? color : 'bg-gray-200'}
    `}
  >
    <motion.div 
      layout
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className={`
        bg-white w-5 h-5 rounded-full shadow-md
        ${active ? 'translate-x-5' : 'translate-x-0'}
      `}
    />
  </div>
);

// --- Sub-Component: Settings Card ---
const SettingCard = ({ icon: Icon, title, description, children, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between"
  >
    <div className="flex items-start gap-4 max-w-[70%]">
      <div className="p-2.5 bg-gray-50 rounded-lg text-gray-600 mt-1">
        <Icon size={20} />
      </div>
      <div>
        <h3 className="font-bold text-gray-900 text-sm">{title}</h3>
        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{description}</p>
      </div>
    </div>
    <div className="flex-shrink-0">
      {children}
    </div>
  </motion.div>
);

const SecuritySettings = () => {
  // State for all settings
  const [settings, setSettings] = useState({
    hipaaMode: true,
    auditLogs: 'strict',
    retention: '7years',
    twoFactor: true,
    breakGlass: false,
    sessionTimeout: 15,
    ipWhitelist: false,
    biometric: true
  });

  const [securityScore, setSecurityScore] = useState(0);

  // Calculate Security Score dynamically
  useEffect(() => {
    let score = 0;
    if (settings.hipaaMode) score += 20;
    if (settings.twoFactor) score += 25;
    if (settings.auditLogs === 'strict') score += 15;
    if (settings.ipWhitelist) score += 15;
    if (settings.biometric) score += 10;
    if (settings.sessionTimeout <= 15) score += 15;
    setSecurityScore(score);
  }, [settings]);

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 font-sans text-gray-800">
      
      {/* --- HEADER & SCORE --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShieldCheck className="text-indigo-600" /> Compliance & Security
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Configure data protection, access controls, and audit protocols.
          </p>
        </div>

        {/* Security Health Widget */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 w-full md:w-auto">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="28" stroke="#f3f4f6" strokeWidth="6" fill="transparent" />
              <motion.circle 
                cx="32" cy="32" r="28" 
                stroke={securityScore > 80 ? "#10b981" : securityScore > 50 ? "#f59e0b" : "#ef4444"} 
                strokeWidth="6" 
                fill="transparent"
                strokeDasharray="175.9"
                initial={{ strokeDashoffset: 175.9 }}
                animate={{ strokeDashoffset: 175.9 - (175.9 * securityScore) / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute font-bold text-sm">{securityScore}%</span>
          </div>
          <div>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Security Health</p>
            <p className={`font-bold text-sm ${securityScore > 80 ? 'text-emerald-600' : 'text-amber-600'}`}>
              {securityScore > 80 ? 'Excellent Protection' : 'Action Recommended'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* --- LEFT COLUMN: DATA & PRIVACY --- */}
        <div className="space-y-6">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 ml-1">Data Privacy (HIPAA)</h2>
          
          <SettingCard 
            icon={Eye} 
            title="HIPAA Privacy Mode" 
            description="Automatically masks patient names and PHI in non-clinical list views (Reception, Billing)."
            delay={0.1}
          >
            <Toggle active={settings.hipaaMode} onToggle={() => toggleSetting('hipaaMode')} color="bg-emerald-500" />
          </SettingCard>

          <SettingCard 
            icon={History} 
            title="Audit Trail Logging" 
            description="Define the granularity of system logs stored for compliance audits."
            delay={0.2}
          >
             <div className="relative">
                <select 
                  value={settings.auditLogs}
                  onChange={(e) => setSettings({...settings, auditLogs: e.target.value})}
                  className="bg-gray-50 border border-gray-200 text-sm rounded-lg p-2 pr-8 appearance-none focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer"
                >
                  <option value="strict">Strict (Reads & Writes)</option>
                  <option value="standard">Standard (Writes Only)</option>
                </select>
                <ChevronDown size={14} className="absolute right-2 top-3 text-gray-400 pointer-events-none"/>
             </div>
          </SettingCard>

          <SettingCard 
            icon={FileText} 
            title="Data Retention Policy" 
            description="Period to retain inactive patient records before auto-archiving to cold storage."
            delay={0.3}
          >
             <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1 border border-gray-200">
                {['5 Years', '7 Years', '10 Years'].map((opt) => {
                  const val = opt.toLowerCase().replace(' ', '');
                  return (
                    <button
                      key={opt}
                      onClick={() => setSettings({...settings, retention: val})}
                      className={`text-[10px] font-bold px-3 py-1.5 rounded-md transition-all ${settings.retention === val ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500'}`}
                    >
                      {opt}
                    </button>
                  )
                })}
             </div>
          </SettingCard>

          {/* DANGER ZONE */}
          <div className="pt-4">
             <SettingCard 
              icon={Siren} 
              title="Break-Glass Protocol" 
              description="Allow emergency override of access permissions. This triggers an immediate alert to the Chief Medical Officer."
              delay={0.4}
            >
              <Toggle active={settings.breakGlass} onToggle={() => toggleSetting('breakGlass')} color="bg-red-500" />
            </SettingCard>
          </div>
        </div>

        {/* --- RIGHT COLUMN: ACCESS CONTROL --- */}
        <div className="space-y-6">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 ml-1">Access Control</h2>

          <SettingCard 
            icon={Smartphone} 
            title="2-Factor Authentication (2FA)" 
            description="Enforce OTP verification for all clinical staff upon login."
            delay={0.1}
          >
            <Toggle active={settings.twoFactor} onToggle={() => toggleSetting('twoFactor')} />
          </SettingCard>

          <SettingCard 
            icon={Fingerprint} 
            title="Biometric Approval" 
            description="Require TouchID/FaceID for sensitive actions (e.g., Prescribing Narcotics)."
            delay={0.2}
          >
            <Toggle active={settings.biometric} onToggle={() => toggleSetting('biometric')} />
          </SettingCard>

          <SettingCard 
            icon={Globe} 
            title="IP Whitelisting" 
            description="Restrict system access to hospital premises network only (VPN required remote)."
            delay={0.3}
          >
            <Toggle active={settings.ipWhitelist} onToggle={() => toggleSetting('ipWhitelist')} />
          </SettingCard>

          <SettingCard 
            icon={Clock} 
            title="Auto-Logout Timer" 
            description="Automatically lock workstation after period of inactivity to prevent unauthorized access."
            delay={0.4}
          >
            <div className="w-32">
               <div className="flex justify-between text-[10px] font-bold text-gray-500 mb-1">
                 <span>5m</span>
                 <span className="text-indigo-600">{settings.sessionTimeout}m</span>
                 <span>60m</span>
               </div>
               <input 
                 type="range" 
                 min="5" max="60" step="5"
                 value={settings.sessionTimeout}
                 onChange={(e) => setSettings({...settings, sessionTimeout: Number(e.target.value)})}
                 className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
               />
            </div>
          </SettingCard>

           {/* STATUS FOOTER */}
           <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3"
           >
              <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
              <div>
                <h4 className="font-bold text-blue-900 text-sm">System is Encrypted</h4>
                <p className="text-xs text-blue-700 mt-1">
                  All data is encrypted at rest using AES-256 and in transit via TLS 1.3. 
                  Last vulnerability scan passed on Oct 24, 2024.
                </p>
              </div>
           </motion.div>

        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;