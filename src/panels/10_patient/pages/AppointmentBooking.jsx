import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Calendar, Clock, MapPin, Video, 
  CreditCard, Smartphone, CheckCircle2, 
  Star, User, Stethoscope, ArrowRight, 
  ArrowLeft, ShieldCheck, FileText, Banknote
} from 'lucide-react';

// --- Mock Data ---
const DEPARTMENTS = ['All', 'General Medicine', 'Cardiology', 'Neurology', 'Orthopedics'];

const DOCTORS = [
  { 
    id: 'DOC-001', name: 'Dr. Rahul Verma', department: 'Neurology', 
    experience: '15 Years', rating: 4.9, reviews: 342, 
    fee: 1200, nextAvailable: 'Today', imageColor: 'bg-indigo-100 text-indigo-600'
  },
  { 
    id: 'DOC-002', name: 'Dr. Sarah Jenkins', department: 'Cardiology', 
    experience: '12 Years', rating: 4.8, reviews: 289, 
    fee: 1500, nextAvailable: 'Tomorrow', imageColor: 'bg-rose-100 text-rose-600'
  },
  { 
    id: 'DOC-003', name: 'Dr. Priya Singh', department: 'General Medicine', 
    experience: '8 Years', rating: 4.7, reviews: 512, 
    fee: 800, nextAvailable: 'Today', imageColor: 'bg-emerald-100 text-emerald-600'
  },
  { 
    id: 'DOC-004', name: 'Dr. Vikram Das', department: 'Orthopedics', 
    experience: '20 Years', rating: 4.9, reviews: 415, 
    fee: 1000, nextAvailable: 'Mar 18', imageColor: 'bg-blue-100 text-blue-600'
  }
];

const DATES = [
  { day: 'Mon', date: '16 Mar' },
  { day: 'Tue', date: '17 Mar' },
  { day: 'Wed', date: '18 Mar' },
  { day: 'Thu', date: '19 Mar' },
  { day: 'Fri', date: '20 Mar' }
];

const TIME_SLOTS = [
  { time: '10:00 AM', available: true },
  { time: '10:30 AM', available: false },
  { time: '11:00 AM', available: true },
  { time: '11:30 AM', available: true },
  { time: '02:00 PM', available: true },
  { time: '02:30 PM', available: true },
  { time: '03:00 PM', available: false },
  { time: '03:30 PM', available: true }
];

// --- Main Page Component ---

const AppointmentBooking = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDept, setFilterDept] = useState('All');
  const [activeDocId, setActiveDocId] = useState(DOCTORS[0].id);
  
  // Booking Workflow State
  const [bookingStep, setBookingStep] = useState(1); // 1: Slot, 2: Details, 3: Payment, 4: Success
  const [selectedDate, setSelectedDate] = useState(DATES[0].date);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [consultType, setConsultType] = useState('In-Person');
  const [visitReason, setVisitReason] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [isProcessing, setIsProcessing] = useState(false);

  const activeDoc = useMemo(() => DOCTORS.find(d => d.id === activeDocId), [activeDocId]);

  const filteredDoctors = useMemo(() => {
    return DOCTORS.filter(d => {
      const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.department.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = filterDept === 'All' || d.department === filterDept;
      return matchesSearch && matchesDept;
    });
  }, [searchQuery, filterDept]);

  const handleDoctorSelect = (id) => {
    setActiveDocId(id);
    setBookingStep(1); // Reset workflow
    setSelectedSlot(null);
    setVisitReason('');
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setBookingStep(4); // Success state
    }, 1500);
  };

  // Financial Math
  const platformFee = 50;
  const totalAmount = activeDoc ? activeDoc.fee + platformFee : 0;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-[1400px] mx-auto">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Book Appointment</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Find the right specialist, choose a convenient slot, and confirm your visit.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <Calendar size={18} /> My Bookings
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Doctor Search & List (5 cols) */}
        <div className="xl:col-span-5 space-y-6">
          
          {/* Filters & Search */}
          <div className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" placeholder="Search doctor or specialty..." 
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm transition-all font-medium"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
              {DEPARTMENTS.map(dept => (
                <button 
                  key={dept} onClick={() => setFilterDept(dept)}
                  className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all shrink-0 ${
                    filterDept === dept ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Doctor List */}
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Available Specialists</span>
              <span className="bg-indigo-100 text-indigo-700 py-0.5 px-2 rounded-full text-[10px] font-bold">{filteredDoctors.length} Found</span>
            </div>
            
            <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
              <AnimatePresence>
                {filteredDoctors.map(doc => {
                  const isActive = activeDocId === doc.id;
                  return (
                    <motion.button
                      key={doc.id}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                      onClick={() => handleDoctorSelect(doc.id)}
                      className={`w-full text-left p-4 rounded-2xl transition-all flex items-start justify-between border-2 group ${
                        isActive ? 'bg-indigo-50/50 border-indigo-600 shadow-sm ring-2 ring-indigo-50' : 'bg-white border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${doc.imageColor}`}>
                          <User size={24}/>
                        </div>
                        <div>
                          <h3 className={`font-black text-base mb-0.5 ${isActive ? 'text-indigo-900' : 'text-slate-900'}`}>{doc.name}</h3>
                          <p className={`text-xs font-bold ${isActive ? 'text-indigo-600' : 'text-slate-500'} mb-1`}>{doc.department} • {doc.experience}</p>
                          <div className="flex items-center gap-1 text-[10px] font-bold text-amber-500">
                            <Star size={12} className="fill-current"/> {doc.rating} <span className="text-slate-400 ml-1">({doc.reviews} Reviews)</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0 pl-2 flex flex-col justify-between items-end">
                        <p className={`text-lg font-black ${isActive ? 'text-indigo-700' : 'text-slate-800'}`}>₹{doc.fee}</p>
                        <span className="mt-2 text-[9px] font-black uppercase text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          Next: {doc.nextAvailable}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Booking Wizard (7 cols) */}
        <div className="xl:col-span-7">
          <AnimatePresence mode="wait">
            {activeDoc && (
              <motion.div
                key={activeDoc.id}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden flex flex-col sticky top-8 min-h-[720px]"
              >
                {/* Doctor Context Header */}
                <div className="p-8 bg-slate-900 text-white relative overflow-hidden shrink-0">
                  <div className="relative z-10 flex items-center gap-6">
                    <div className="w-20 h-20 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white shrink-0">
                      <Stethoscope size={36} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-2.5 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded-md text-[10px] font-black uppercase tracking-widest text-indigo-200">
                          {activeDoc.department}
                        </span>
                      </div>
                      <h2 className="text-3xl font-black mb-1">{activeDoc.name}</h2>
                      <p className="text-slate-400 text-sm font-medium">Consultation Fee: <span className="text-emerald-400 font-bold">₹{activeDoc.fee}</span></p>
                    </div>
                  </div>
                  {/* Background Progress Indicator */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-white/10">
                    <motion.div 
                      className="h-full bg-emerald-500" 
                      initial={{ width: '25%' }}
                      animate={{ width: bookingStep === 1 ? '33%' : bookingStep === 2 ? '66%' : bookingStep === 3 ? '90%' : '100%' }} 
                    />
                  </div>
                </div>

                <div className="p-8 bg-slate-50/50 flex-1 flex flex-col overflow-y-auto custom-scrollbar">
                  
                  {/* WIZARD STEP 1: DATE & TIME SLOT */}
                  {bookingStep === 1 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col">
                      <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4">1. Select Date & Time</h3>
                      
                      {/* Date Scroller */}
                      <div className="flex gap-3 overflow-x-auto pb-4 custom-scrollbar mb-4">
                        {DATES.map(d => (
                          <button
                            key={d.date} onClick={() => { setSelectedDate(d.date); setSelectedSlot(null); }}
                            className={`flex flex-col items-center justify-center p-4 min-w-[80px] rounded-2xl border-2 transition-all ${
                              selectedDate === d.date ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' : 'border-slate-200 bg-white text-slate-500 hover:border-indigo-300 hover:bg-slate-50'
                            }`}
                          >
                            <span className="text-[10px] font-black uppercase tracking-widest mb-1">{d.day}</span>
                            <span className="text-lg font-black">{d.date.split(' ')[0]}</span>
                            <span className="text-[10px] font-bold mt-1">{d.date.split(' ')[1]}</span>
                          </button>
                        ))}
                      </div>

                      {/* Time Slots Grid */}
                      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm mb-6">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2"><Clock size={14}/> Available Slots</p>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                          {TIME_SLOTS.map(slot => (
                            <button
                              key={slot.time} disabled={!slot.available}
                              onClick={() => setSelectedSlot(slot.time)}
                              className={`py-3 rounded-xl text-xs font-black transition-all ${
                                !slot.available ? 'bg-slate-100 text-slate-400 opacity-50 cursor-not-allowed' :
                                selectedSlot === slot.time ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' :
                                'bg-white border border-slate-200 text-slate-700 hover:border-indigo-400 hover:text-indigo-600'
                              }`}
                            >
                              {slot.time}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-auto">
                        <button 
                          disabled={!selectedSlot} onClick={() => setBookingStep(2)}
                          className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:bg-slate-300 disabled:shadow-none"
                        >
                          Proceed to Details <ArrowRight size={18}/>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* WIZARD STEP 2: INTAKE DETAILS */}
                  {bookingStep === 2 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col">
                      <div className="flex items-center gap-3 mb-6">
                        <button onClick={() => setBookingStep(1)} className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors">
                          <ArrowLeft size={16}/>
                        </button>
                        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">2. Intake Details</h3>
                      </div>

                      <div className="space-y-6 flex-1">
                        {/* Consultation Type */}
                        <div className="space-y-3">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Consultation Mode</label>
                          <div className="grid grid-cols-2 gap-4">
                            <label className={`flex flex-col items-center justify-center gap-2 p-4 border-2 rounded-2xl cursor-pointer transition-all ${consultType === 'In-Person' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'}`}>
                              <input type="radio" name="mode" value="In-Person" className="hidden" onChange={() => setConsultType('In-Person')} checked={consultType === 'In-Person'} />
                              <MapPin size={24} />
                              <span className="font-bold text-sm">Hospital Visit</span>
                            </label>
                            <label className={`flex flex-col items-center justify-center gap-2 p-4 border-2 rounded-2xl cursor-pointer transition-all ${consultType === 'Video' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'}`}>
                              <input type="radio" name="mode" value="Video" className="hidden" onChange={() => setConsultType('Video')} checked={consultType === 'Video'} />
                              <Video size={24} />
                              <span className="font-bold text-sm">Video Consult</span>
                            </label>
                          </div>
                        </div>

                        {/* Reason for Visit */}
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Reason for Visit / Symptoms</label>
                          <textarea 
                            value={visitReason} onChange={(e) => setVisitReason(e.target.value)}
                            placeholder="Briefly describe your symptoms to help the doctor prepare..."
                            rows="4"
                            className="w-full p-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 outline-none text-sm font-medium text-slate-800 resize-none shadow-sm"
                          />
                        </div>

                        {/* Summary Card */}
                        <div className="bg-slate-100 p-4 rounded-2xl flex items-center justify-between">
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Selected Slot</p>
                            <p className="font-bold text-slate-800">{selectedDate} • {selectedSlot}</p>
                          </div>
                          <button onClick={() => setBookingStep(1)} className="text-xs font-bold text-indigo-600 hover:underline">Edit</button>
                        </div>
                      </div>

                      <div className="mt-auto pt-6">
                        <button 
                          disabled={!visitReason} onClick={() => setBookingStep(3)}
                          className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:bg-slate-300 disabled:shadow-none"
                        >
                          Proceed to Payment <ArrowRight size={18}/>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* WIZARD STEP 3: PAYMENT */}
                  {bookingStep === 3 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col">
                      <div className="flex items-center gap-3 mb-6">
                        <button onClick={() => setBookingStep(2)} className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors">
                          <ArrowLeft size={16}/>
                        </button>
                        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">3. Secure Payment</h3>
                      </div>

                      {/* Bill Summary */}
                      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm mb-6">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Payment Summary</h4>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between text-slate-600 font-medium">
                            <span>Consultation Fee</span>
                            <span>₹{activeDoc.fee}</span>
                          </div>
                          <div className="flex justify-between text-slate-600 font-medium">
                            <span>Platform & Tax</span>
                            <span>₹{platformFee}</span>
                          </div>
                          <div className="h-px bg-slate-100 my-2" />
                          <div className="flex justify-between text-lg font-black text-slate-900">
                            <span>Total Payable</span>
                            <span>₹{totalAmount}</span>
                          </div>
                        </div>
                      </div>

                      {/* Payment Methods */}
                      <div className="space-y-3 flex-1">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Select Method</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {[
                            { id: 'UPI', icon: Smartphone, label: 'UPI / QR' },
                            { id: 'Card', icon: CreditCard, label: 'Credit Card' },
                            { id: 'NetBanking', icon: Banknote, label: 'Net Banking' },
                          ].map(method => (
                            <button
                              key={method.id} onClick={() => setPaymentMethod(method.id)}
                              className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                                paymentMethod === method.id 
                                ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                                : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                              }`}
                            >
                              <method.icon size={24} />
                              <span className="text-xs font-bold">{method.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-auto pt-6 text-center">
                        <p className="text-[10px] text-slate-400 font-bold uppercase flex items-center justify-center gap-1 mb-4">
                          <ShieldCheck size={14} className="text-emerald-500"/> 100% Secure Encrypted Payment
                        </p>
                        <button 
                          onClick={handlePayment} disabled={isProcessing}
                          className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black text-lg shadow-lg shadow-emerald-600/30 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                          {isProcessing ? <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : `Pay ₹${totalAmount} & Confirm`}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* WIZARD STEP 4: SUCCESS */}
                  {bookingStep === 4 && (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex-1 flex flex-col items-center justify-center text-center p-8">
                      <div className="w-24 h-24 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-inner">
                        <CheckCircle2 size={48} />
                      </div>
                      <h2 className="text-3xl font-black text-slate-900 mb-2">Booking Confirmed!</h2>
                      <p className="text-slate-500 text-sm mb-8">Your appointment with {activeDoc.name} has been successfully scheduled.</p>
                      
                      <div className="bg-white border border-slate-200 p-6 rounded-2xl w-full max-w-sm mb-8 shadow-sm text-left space-y-3">
                        <div className="flex justify-between">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Apt ID</span>
                          <span className="text-sm font-black text-indigo-600">APT-2026-992</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Date & Time</span>
                          <span className="text-sm font-bold text-slate-800">{selectedDate} • {selectedSlot}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Mode</span>
                          <span className="text-sm font-bold text-slate-800">{consultType}</span>
                        </div>
                      </div>

                      <div className="flex gap-4 w-full max-w-sm">
                        <button className="flex-1 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                          <FileText size={16}/> Receipt
                        </button>
                        <button onClick={() => setBookingStep(1)} className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-md hover:bg-indigo-700 transition-all">
                          Done
                        </button>
                      </div>
                    </motion.div>
                  )}

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default AppointmentBooking;