import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Receipt, Search, Plus, Trash2, 
  CreditCard, Banknote, ShieldCheck, 
  Percent, Calculator, User, Printer,
  CheckCircle2, ArrowRight, ShoppingCart,
  AlertCircle, ChevronRight
} from 'lucide-react';

// --- Mock Data ---
const MEDICINE_DB = [
  { id: 'M1', name: 'Amoxicillin 500mg', price: 120.00, stock: 450, tax: 12 },
  { id: 'M2', name: 'Paracetamol 650mg', price: 15.50, stock: 1200, tax: 5 },
  { id: 'M3', name: 'Atorvastatin 40mg', price: 85.00, stock: 80, tax: 12 },
  { id: 'M4', name: 'Insulin Glargine', price: 1250.00, stock: 15, tax: 18 },
  { id: 'M5', name: 'Pantoprazole 40mg', price: 45.00, stock: 300, tax: 12 },
];

const TAX_PRESETS = [
  { label: 'GST 5%', value: 5 },
  { label: 'GST 12%', value: 12 },
  { label: 'GST 18%', value: 18 },
  { label: 'Exempt 0%', value: 0 },
];

// --- Main Page Component ---

const PharmacyBilling = () => {
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [isSuccess, setIsSuccess] = useState(false);

  // --- Logic ---
  const filteredMeds = useMemo(() => 
    MEDICINE_DB.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase())), 
  [searchQuery]);

  const addToCart = (med) => {
    const exists = cart.find(item => item.id === med.id);
    if (exists) {
      setCart(cart.map(item => item.id === med.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...med, qty: 1 }]);
    }
    setSearchQuery('');
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));

  const updateQty = (id, delta) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  const totals = useMemo(() => {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const taxTotal = cart.reduce((acc, item) => acc + ((item.price * item.qty) * (item.tax / 100)), 0);
    const total = (subtotal + taxTotal) - discount;
    return { subtotal, taxTotal, total };
  }, [cart, discount]);

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-12 rounded-[3rem] shadow-xl text-center max-w-md border border-slate-100">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Payment Received</h2>
          <p className="text-slate-500 mb-8">Transaction #TXN-99201 processed successfully.</p>
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mb-8">
            <p className="text-xs font-bold text-slate-400 uppercase mb-1">Amount Paid</p>
            <p className="text-3xl font-black text-slate-900">₹{totals.total.toFixed(2)}</p>
          </div>
          <div className="flex flex-col gap-3">
            <button onClick={() => window.print()} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 flex items-center justify-center gap-2">
              <Printer size={20} /> Print Invoice
            </button>
            <button onClick={() => {setCart([]); setIsSuccess(false);}} className="w-full py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold">New Bill</button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Pharmacy Billing</h1>
          <p className="text-slate-500 text-sm mt-1">Generate digital invoices, apply taxes, and record payments.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <User size={18} className="text-indigo-500" />
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Billing For</p>
              <p className="text-sm font-bold text-slate-800">Walk-in Patient</p>
            </div>
            <ChevronRight size={16} className="text-slate-300" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Bill Builder */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Medicine Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search medicine by name or scan barcode..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-transparent rounded-2xl shadow-sm focus:border-indigo-500 outline-none text-lg font-medium transition-all"
            />
            
            {/* Search Dropdown */}
            <AnimatePresence>
              {searchQuery && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-200 shadow-2xl z-30 overflow-hidden">
                  {filteredMeds.map(med => (
                    <button 
                      key={med.id} 
                      onClick={() => addToCart(med)}
                      className="w-full text-left p-4 hover:bg-indigo-50 flex justify-between items-center border-b border-slate-50 last:border-0 transition-colors"
                    >
                      <div>
                        <p className="font-bold text-slate-900">{med.name}</p>
                        <p className="text-xs text-slate-500">Stock: {med.stock} units • Tax: {med.tax}%</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-black text-slate-900">₹{med.price.toFixed(2)}</span>
                        <div className="p-2 bg-indigo-600 text-white rounded-lg"><Plus size={16} /></div>
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Cart Table */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden min-h-[400px] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <ShoppingCart size={18} className="text-indigo-500" /> Current Bill Items
              </h3>
              <span className="text-xs font-bold text-slate-500 bg-white px-2 py-1 rounded-lg border border-slate-200">{cart.length} Items</span>
            </div>

            <div className="flex-1 overflow-y-auto">
              {cart.length > 0 ? (
                <table className="w-full text-left">
                  <thead className="bg-slate-50/50 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-3">Medicine</th>
                      <th className="px-6 py-3">Price</th>
                      <th className="px-6 py-3">Qty</th>
                      <th className="px-6 py-3">Total</th>
                      <th className="px-6 py-3 text-right"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {cart.map((item) => (
                      <tr key={item.id} className="group hover:bg-slate-50/80 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-800">{item.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Tax: {item.tax}%</p>
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-600">₹{item.price.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3 bg-slate-100 w-max rounded-lg px-2 py-1">
                            <button onClick={() => updateQty(item.id, -1)} className="hover:text-indigo-600 transition-colors font-black">-</button>
                            <span className="text-sm font-bold min-w-[20px] text-center">{item.qty}</span>
                            <button onClick={() => updateQty(item.id, 1)} className="hover:text-indigo-600 transition-colors font-black">+</button>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-bold text-slate-900">₹{(item.price * item.qty).toFixed(2)}</td>
                        <td className="px-6 py-4 text-right">
                          <button onClick={() => removeFromCart(item.id)} className="p-2 text-slate-300 hover:text-rose-500 transition-colors">
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="h-full flex flex-col items-center justify-center py-20 text-slate-400">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                    <Receipt size={32} className="opacity-20" />
                  </div>
                  <p className="font-bold">Bill is empty</p>
                  <p className="text-sm">Search medicines to start generating the bill.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Totals & Payment */}
        <div className="space-y-6">
          
          {/* Billing Calculation Panel */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
            <div className="p-6 bg-slate-900 text-white">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Final Summary</h3>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Total Amount</p>
                  <p className="text-4xl font-black italic">₹{totals.total.toFixed(2)}</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-md border border-emerald-500/30">Tax Inclusive</span>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">Subtotal</span>
                <span className="font-bold text-slate-800">₹{totals.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">Applied Tax</span>
                <span className="font-bold text-emerald-600">+ ₹{totals.taxTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm items-center">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 font-medium">Discount</span>
                  <Percent size={14} className="text-indigo-400" />
                </div>
                <input 
                  type="number" 
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value))}
                  className="w-20 px-2 py-1 bg-slate-50 border border-slate-200 rounded text-right text-sm font-bold outline-none focus:border-indigo-500"
                />
              </div>
              <div className="h-px bg-slate-100 my-2"></div>
              
              {/* Payment Mode Selector */}
              <div className="space-y-3 pt-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select Payment Method</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'UPI', icon: ArrowRight, label: 'UPI / QR' },
                    { id: 'Cash', icon: Banknote, label: 'Cash' },
                    { id: 'Card', icon: CreditCard, label: 'Card' },
                    { id: 'Insurance', icon: ShieldCheck, label: 'Insurance' },
                  ].map(method => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-bold transition-all ${
                        paymentMethod === method.id 
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                        : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'
                      }`}
                    >
                      <method.icon size={14} />
                      {method.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button 
                disabled={cart.length === 0}
                onClick={() => setIsSuccess(true)}
                className="w-full mt-6 py-4 bg-emerald-600 text-white rounded-2xl font-black text-lg shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Finalize & Collect <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* Quick Info / Stock Alert */}
          {cart.some(item => item.stock < 50) && (
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
              <AlertCircle size={20} className="text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-amber-900 uppercase tracking-wider">Low Stock Warning</p>
                <p className="text-xs text-amber-700 mt-1">Some items in this bill are below safety levels. Inventory reorder suggested.</p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default PharmacyBilling;