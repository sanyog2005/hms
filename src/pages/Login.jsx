import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Lock, Eye, EyeOff, Activity, 
  ArrowRight, ShieldCheck, CheckCircle2,
  Stethoscope, Building2, UserCog, Pill, 
  Microscope, Phone, FileText 
} from 'lucide-react';
import { ROLES, PANEL_ROUTES } from '../utils/roleMapping';

const Login = () => {
  const navigate = useNavigate();
  
  // Form State
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeRole, setActiveRole] = useState(null);

  // --- Quick Access Configuration ---
  const DEMO_ACCOUNTS = [
    { role: 'Super Admin', email: 'admin@hms.com', icon: ShieldCheck, color: 'text-purple-600 bg-purple-50 border-purple-200' },
    { role: 'Hospital Admin', email: 'hosp@hms.com', icon: Building2, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
    { role: 'Doctor', email: 'doc@hms.com', icon: Stethoscope, color: 'text-blue-600 bg-blue-50 border-blue-200' },
    { role: 'Nurse', email: 'nurse@hms.com', icon: Activity, color: 'text-cyan-600 bg-cyan-50 border-cyan-200' },
    { role: 'Receptionist', email: 'recep@hms.com', icon: Phone, color: 'text-pink-600 bg-pink-50 border-pink-200' },
    { role: 'Pharmacist', email: 'pharm@hms.com', icon: Pill, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    { role: 'Radiology Tech', email: 'radio@hms.com', icon: Microscope, color: 'text-teal-600 bg-teal-50 border-teal-200' },
    { role: 'Lab Tech', email: 'lab@hms.com', icon: Microscope, color: 'text-teal-600 bg-teal-50 border-teal-200' },
    { role: 'Accountant', email: 'account@hms.com', icon: FileText, color: 'text-amber-600 bg-amber-50 border-amber-200' },
    { role: 'Patient', email: 'pat@hms.com', icon: User, color: 'text-gray-600 bg-gray-50 border-gray-200' },
  ];

  // --- Handlers ---

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleQuickLogin = (account) => {
    setFormData({ email: account.email, password: 'password123' });
    setActiveRole(account.role);
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Simulate API Network Latency
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const email = formData.email.toLowerCase();
      let userRole = null;

      // Logic to determine role based on email string
      if (email.includes('admin')) userRole = ROLES.SUPER_ADMIN;
      else if (email.includes('hosp')) userRole = ROLES.HOSPITAL_ADMIN;
      else if (email.includes('doc')) userRole = ROLES.DOCTOR;
      else if (email.includes('nurse')) userRole = ROLES.NURSE;
      else if (email.includes('recep')) userRole = ROLES.RECEPTIONIST;
      else if (email.includes('account')) userRole = ROLES.ACOUNT;
      else if (email.includes('radio')) userRole = ROLES.RADIO;
      else if (email.includes('pharm')) userRole = ROLES.PHARMACY;
      else if (email.includes('lab')) userRole = ROLES.LAB;
      else if (email.includes('pat')) userRole = ROLES.PATIENT;
      else throw new Error('Account not found. Please use a demo account.');

      // Success
      localStorage.setItem('authToken', 'mock-token-xyz');
      localStorage.setItem('userRole', userRole);
      
      const route = PANEL_ROUTES[userRole];
      if (route) navigate(route);
      else throw new Error('Route configuration missing.');

    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // --- Sub-Component: Floating Label Input ---
  const FloatingInput = ({ label, name, type = "text", value, onChange, icon: Icon, isPasswordToggle = false }) => {
    const [isFocused, setIsFocused] = useState(false);
    const hasValue = value.length > 0;

    return (
      <div className="relative group">
        <div className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-200 ${isFocused || hasValue ? 'text-blue-600' : 'text-gray-400'}`}>
          <Icon size={20} />
        </div>
        
        <input
          type={isPasswordToggle ? (showPassword ? "text" : "password") : type}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`
            w-full pl-10 pr-4 pt-5 pb-2 bg-gray-50 border-2 rounded-xl outline-none transition-all duration-200 font-medium text-gray-800
            ${isFocused ? 'border-blue-500 bg-white shadow-lg shadow-blue-500/10' : 'border-gray-100 hover:border-gray-200'}
            ${error ? 'border-red-200 bg-red-50/30' : ''}
          `}
        />
        
        <label className={`
          absolute left-10 transition-all duration-200 pointer-events-none
          ${isFocused || hasValue ? 'top-2 text-[10px] font-bold uppercase tracking-wider text-blue-600' : 'top-1/2 -translate-y-1/2 text-sm text-gray-500'}
        `}>
          {label}
        </label>

        {isPasswordToggle && (
          <button 
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 w-full h-full  min-h-screen flex font-sans bg-white overflow-hidden">
      
      {/* --- LEFT SIDE: IMMERSIVE VISUAL --- */}
      <motion.div 
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: "50%", opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="hidden lg:flex relative bg-slate-900 flex-col justify-between p-16 overflow-hidden"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
           <img 
            src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2532&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay scale-105" 
            alt="Medical Dashboard" 
           />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-blue-900/40 to-slate-900/90" />
        </div>

        {/* Floating Abstract Shapes */}
        <motion.div 
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }} 
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-20 w-64 h-64 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"
        />
        <motion.div 
          animate={{ y: [0, 20, 0], opacity: [0.2, 0.5, 0.2] }} 
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-20 left-20 w-80 h-80 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"
        />

        {/* Content */}
        <div className="relative z-10">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-xl border border-white/10 shadow-xl">
               <Activity className="text-white" size={28} />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">MediCore HMS</span>
          </motion.div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-5xl font-bold text-white leading-[1.1] mb-6"
          >
            The Operating System <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              for Modern Healthcare.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-slate-300 text-lg max-w-lg leading-relaxed"
          >
            Join 500+ hospitals utilizing MediCore to reduce operational costs, optimize patient flow, and ensure 99.9% clinical compliance.
          </motion.p>
        </div>

        {/* Status Card */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="relative z-10 bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl max-w-sm"
        >
          <div className="flex items-center gap-4 mb-3">
             <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
               <CheckCircle2 size={20} />
             </div>
             <div>
               <h4 className="text-white font-semibold">System Operational</h4>
               <p className="text-xs text-slate-400">All modules running at peak performance.</p>
             </div>
          </div>
          <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
             <div className="bg-green-400 h-full w-[98%] shadow-[0_0_10px_rgba(74,222,128,0.5)]"></div>
          </div>
        </motion.div>
      </motion.div>

      {/* --- RIGHT SIDE: INTERACTIVE FORM --- */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex-1 flex flex-col justify-center items-center p-8 lg:p-12 overflow-y-auto"
      >
        <div className="w-full max-w-md space-y-8">
          
          <div className="text-center lg:text-left m-10">
             <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Welcome Back</h2>
             <p className="text-slate-500 mt-2 text-sm">Enter your credentials to access the secure portal.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <FloatingInput 
              label="Email Address" 
              name="email"
              value={formData.email} 
              onChange={handleChange} 
              icon={User} 
            />
            
            <div className="space-y-1">
              <FloatingInput 
                label="Password" 
                name="password"
                type="password"
                value={formData.password} 
                onChange={handleChange} 
                icon={Lock} 
                isPasswordToggle
              />
              <div className="flex justify-end">
                <button type="button" className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline">
                  Forgot Password?
                </button>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm flex items-center gap-2 border border-red-100"
                >
                  <div className="w-1.5 h-1.5 bg-red-600 rounded-full flex-shrink-0" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              className={`
                w-full py-4 rounded-xl font-bold text-white shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition-all
                ${loading ? 'bg-slate-800 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-700'}
              `}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verifying...
                </>
              ) : (
                <>Sign In Securely <ArrowRight size={18} /></>
              )}
            </motion.button>
          </form>

          {/* Quick Access Grid */}
          <div className="pt-8 relative">
             <div className="absolute top-8 left-0 w-full border-t border-gray-100" />
             <div className="relative flex justify-center -mt-3 mb-6">
                <span className="bg-white px-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Developer Quick Access
                </span>
             </div>

             <div className="grid grid-cols-2 gap-3">
               {DEMO_ACCOUNTS.map((account, idx) => (
                 <motion.button
                   key={account.role}
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.2 + (idx * 0.05) }}
                   onClick={() => handleQuickLogin(account)}
                   className={`
                     flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 text-left group
                     ${activeRole === account.role 
                        ? `ring-2 ring-offset-1 ring-blue-500 bg-white border-transparent shadow-md` 
                        : 'bg-white border-gray-100 hover:border-blue-200 hover:shadow-sm hover:bg-gray-50'
                     }
                   `}
                 >
                   <div className={`
                     p-2 rounded-lg transition-colors group-hover:scale-110 duration-200
                     ${activeRole === account.role ? 'bg-blue-600 text-white' : account.color}
                   `}>
                     <account.icon size={16} />
                   </div>
                   <div className="min-w-0">
                     <p className={`text-xs font-bold truncate ${activeRole === account.role ? 'text-blue-900' : 'text-gray-700'}`}>
                       {account.role}
                     </p>
                     <p className="text-[10px] text-gray-400 truncate">Click to fill</p>
                   </div>
                 </motion.button>
               ))}
             </div>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-xs text-gray-400 flex items-center justify-center gap-2">
            <ShieldCheck size={12} /> 256-bit SSL Encrypted • HIPAA Compliant
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;