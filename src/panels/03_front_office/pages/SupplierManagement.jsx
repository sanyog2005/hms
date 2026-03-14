import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Truck, Building2, FilePlus, Search, 
  Plus, Phone, Mail, MapPin, 
  ShoppingCart, Clock, CheckCircle2, 
  AlertCircle, ChevronRight, Filter, 
  Download, MoreVertical, X, Package
} from 'lucide-react';

// --- Mock Data ---
const SUPPLIERS = [
  { id: 'SUP-101', name: 'Global Pharma Corp', contact: 'John Smith', phone: '+91 98800-11223', email: 'orders@globalpharma.com', category: 'General Medicines', rating: 4.8 },
  { id: 'SUP-102', name: 'Lifeline Med-Tech', contact: 'Sarah Adams', phone: '+91 97766-55443', email: 'sales@lifeline.in', category: 'Surgical Equipment', rating: 4.5 },
  { id: 'SUP-103', name: 'Bio-Gen Logistics', contact: 'Amit Shah', phone: '+91 94455-66778', email: 'supply@biogen.com', category: 'Cold-Chain (Insulin)', rating: 4.9 },
];

const PURCHASE_ORDERS = [
  { id: 'PO-2026-884', supplier: 'Global Pharma Corp', date: 'Mar 10, 2026', amount: '₹ 1,25,400', status: 'Received', items: 12 },
  { id: 'PO-2026-890', supplier: 'Bio-Gen Logistics', date: 'Mar 12, 2026', amount: '₹ 45,000', status: 'In Transit', items: 4 },
  { id: 'PO-2026-892', supplier: 'Lifeline Med-Tech', date: 'Mar 12, 2026', amount: '₹ 2,10,000', status: 'Pending Approval', items: 8 },
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 shrink-0`}>
      <Icon size={22} className={color.replace('bg-', 'text-')} />
    </div>
    <div>
      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
    </div>
  </div>
);

// --- Main Page Component ---

const SupplierManagement = () => {
  const [activeTab, setActiveTab] = useState('suppliers'); // 'suppliers' | 'orders'
  const [isAddingSupplier, setIsAddingSupplier] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 max-w-7xl mx-auto">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Procurement & Suppliers</h1>
          <p className="text-slate-500 text-sm mt-1">Manage vendor relationships and track supply chain orders.</p>
        </div>
        <div className="flex gap-3">
          {activeTab === 'suppliers' ? (
            <button 
              onClick={() => setIsAddingSupplier(true)}
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2"
            >
              <Plus size={18} /> Add New Supplier
            </button>
          ) : (
            <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200 flex items-center gap-2">
              <FilePlus size={18} /> Create Purchase Order
            </button>
          )}
        </div>
      </div>

      {/* KPI STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 max-w-7xl mx-auto">
        <StatCard title="Active Suppliers" value="24" subtitle="Across 8 categories" icon={Building2} color="bg-blue-500" />
        <StatCard title="Pending POs" value="07" subtitle="Awaiting delivery" icon={Clock} color="bg-amber-500" />
        <StatCard title="Total Spend (MTD)" value="₹ 8.4L" subtitle="Purchase volume" icon={ShoppingCart} color="bg-indigo-500" />
        <StatCard title="Inventory Health" value="94%" subtitle="Stock fulfillment rate" icon={CheckCircle2} color="bg-emerald-500" />
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="max-w-7xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
        
        {/* Navigation & Search Bar */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="flex bg-slate-200/50 p-1 rounded-xl w-full lg:w-auto">
            <button 
              onClick={() => setActiveTab('suppliers')}
              className={`flex-1 lg:flex-none px-8 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'suppliers' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Supplier Directory
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className={`flex-1 lg:flex-none px-8 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'orders' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Purchase Orders
            </button>
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder={activeTab === 'suppliers' ? "Search suppliers..." : "Search PO number or supplier..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm shadow-sm"
              />
            </div>
            <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50"><Filter size={18}/></button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-x-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'suppliers' ? (
              <motion.div 
                key="suppliers"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50/50 text-[11px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">
                    <tr>
                      <th className="px-8 py-4">Supplier Name</th>
                      <th className="px-6 py-4">Contact Info</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Rating</th>
                      <th className="px-8 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {SUPPLIERS.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase())).map((sup) => (
                      <tr key={sup.id} className="group hover:bg-slate-50/80 transition-colors">
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-4">
                            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl font-bold">
                              {sup.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-bold text-slate-900">{sup.name}</p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">ID: {sup.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2 text-slate-600 text-xs font-medium">
                              <Phone size={12} className="text-slate-400"/> {sup.phone}
                            </div>
                            <div className="flex items-center gap-2 text-slate-600 text-xs font-medium">
                              <Mail size={12} className="text-slate-400"/> {sup.email}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="bg-slate-100 px-3 py-1 rounded-full text-[10px] font-bold text-slate-600 uppercase">
                            {sup.category}
                          </span>
                        </td>
                        <td className="px-6 py-5 font-bold text-slate-700">⭐ {sup.rating}</td>
                        <td className="px-8 py-5 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"><Phone size={16}/></button>
                            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"><MoreVertical size={16}/></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            ) : (
              <motion.div 
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50/50 text-[11px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">
                    <tr>
                      <th className="px-8 py-4">Order ID & Date</th>
                      <th className="px-6 py-4">Supplier</th>
                      <th className="px-6 py-4">Order Total</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-8 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {PURCHASE_ORDERS.map((po) => (
                      <tr key={po.id} className="group hover:bg-slate-50/80 transition-colors">
                        <td className="px-8 py-5">
                          <p className="font-mono font-bold text-slate-900">{po.id}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{po.date}</p>
                        </td>
                        <td className="px-6 py-5 font-bold text-slate-700">{po.supplier}</td>
                        <td className="px-6 py-5">
                          <p className="font-bold text-slate-900">{po.amount}</p>
                          <p className="text-[10px] text-slate-400 font-medium">{po.items} Items</p>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase flex items-center gap-1.5 w-max border ${
                            po.status === 'Received' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                            po.status === 'In Transit' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                            'bg-amber-50 text-amber-700 border-amber-100'
                          }`}>
                            <Package size={12} /> {po.status}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-right">
                          <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"><Download size={18}/></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ADD SUPPLIER MODAL */}
      <AnimatePresence>
        {isAddingSupplier && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsAddingSupplier(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl z-[101] overflow-hidden"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                    <Plus className="text-indigo-600" /> New Supplier Onboarding
                  </h2>
                  <button onClick={() => setIsAddingSupplier(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
                    <X size={20} />
                  </button>
                </div>

                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsAddingSupplier(false); }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5 md:col-span-2">
                      <label className="text-sm font-bold text-slate-700">Company Name *</label>
                      <input type="text" placeholder="e.g., Global Pharma" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20" required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-slate-700">Category *</label>
                      <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm appearance-none">
                        <option>General Medicines</option><option>Surgical</option><option>Refrigerated</option><option>Consumables</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-slate-700">Point of Contact</label>
                      <input type="text" placeholder="Manager Name" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-slate-700">Email Address</label>
                      <input type="email" placeholder="vendor@example.com" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-slate-700">Phone Number *</label>
                      <input type="tel" placeholder="+91 00000-00000" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20" required />
                    </div>
                  </div>

                  <div className="pt-6 flex justify-end gap-3">
                    <button type="button" onClick={() => setIsAddingSupplier(false)} className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl text-sm font-bold">Cancel</button>
                    <button type="submit" className="px-8 py-3 bg-indigo-600 text-white rounded-xl text-sm font-black shadow-lg shadow-indigo-200">Register Supplier</button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

export default SupplierManagement;