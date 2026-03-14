import React, { useState } from 'react';
import { Plus, Trash2, Printer, Save, Pill, Stethoscope, User } from 'lucide-react';

const PrescriptionManager = () => {
  // State for dynamic medicine list
  const [medicines, setMedicines] = useState([
    { id: 1, name: '', dosage: '', freq: '', duration: '', instruction: '' },
  ]);

  // Handlers for dynamic rows
  const addMedicine = () => {
    setMedicines([...medicines, { id: Date.now(), name: '', dosage: '', freq: '', duration: '', instruction: '' }]);
  };

  const removeMedicine = (id) => {
    if (medicines.length > 1) {
      setMedicines(medicines.filter(med => med.id !== id));
    }
  };

  // Trigger browser print
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto bg-gray-50 min-h-screen print:bg-white print:p-0">
      
      {/* 🖨️ PRINT ONLY HEADER (Hidden on screen, visible on paper) */}
      <div className="hidden print:block text-center border-b-2 border-gray-800 pb-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-900">MediCare Super Specialty Hospital</h1>
        <p className="text-sm text-gray-600">123 Health Avenue, New Delhi, India | Ph: +91-11-23456789</p>
        <p className="text-sm text-gray-600">Email: contact@medicare.com | Reg No: DEL-9921-H</p>
      </div>

      {/* 💻 SCREEN HEADER (Visible on screen, hidden on paper) */}
      <div className="flex justify-between items-center mb-6 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <Pill className="mr-3 text-blue-600" size={28} />
            Write Prescription
          </h1>
          <p className="text-gray-500 text-sm mt-1">Create and print digital prescriptions instantly.</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center hover:bg-gray-50 shadow-sm transition">
            <Save size={18} className="mr-2" /> Save Draft
          </button>
          <button 
            onClick={handlePrint}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg flex items-center hover:bg-blue-700 shadow-md transition"
          >
            <Printer size={18} className="mr-2" /> Print Rx
          </button>
        </div>
      </div>

      {/* 📄 MAIN PRESCRIPTION CARD */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden print:shadow-none print:border-none">
        
        {/* Patient Info Strip */}
        <div className="bg-blue-50/50 p-4 border-b border-gray-200 flex flex-wrap justify-between items-center text-sm print:bg-white">
          <div className="flex items-center space-x-6 w-full md:w-auto mb-2 md:mb-0">
            <div className="flex items-center text-gray-700">
              <User size={16} className="mr-2 text-blue-500"/>
              <span className="font-semibold mr-1">Patient:</span> Rajesh Kumar
            </div>
            <div className="text-gray-700"><span className="font-semibold">Age/Sex:</span> 45/M</div>
            <div className="text-gray-700"><span className="font-semibold">Weight:</span> 72 kg</div>
          </div>
          <div className="flex items-center text-gray-700">
            <span className="font-semibold mr-2">Date:</span> {new Date().toLocaleDateString()}
          </div>
        </div>

        <div className="p-6">
          {/* Clinical Notes / Vitals */}
          <div className="mb-8">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-3 flex items-center border-b pb-2">
              <Stethoscope size={16} className="mr-2 text-gray-500" /> 
              Clinical Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Chief Complaints</label>
                <textarea 
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none print:border-none print:p-0 print:resize-none"
                  rows="2"
                  placeholder="E.g., High fever and body ache since 3 days..."
                ></textarea>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Diagnosis</label>
                <textarea 
                  className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none print:border-none print:p-0 print:resize-none"
                  rows="2"
                  placeholder="E.g., Viral Pyrexia"
                ></textarea>
              </div>
            </div>
          </div>

          {/* Rx Icon & Medicine Table */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <span className="text-4xl font-serif font-bold text-gray-800 mr-2">Rx</span>
              <div className="h-px bg-gray-200 flex-1"></div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                    <th className="pb-3 w-1/3">Medicine Name</th>
                    <th className="pb-3 w-32">Dosage</th>
                    <th className="pb-3 w-32">Frequency</th>
                    <th className="pb-3 w-32">Duration</th>
                    <th className="pb-3">Instructions</th>
                    <th className="pb-3 w-10 text-center print:hidden"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {medicines.map((med, index) => (
                    <tr key={med.id} className="group">
                      <td className="py-3 pr-2">
                        <div className="flex items-center">
                          <span className="text-gray-400 text-sm font-medium w-6">{index + 1}.</span>
                          <input 
                            type="text" 
                            placeholder="e.g. Tab. Paracetamol" 
                            className="w-full border border-gray-300 p-2 rounded focus:border-blue-500 outline-none print:border-none print:p-0 font-medium text-gray-800"
                          />
                        </div>
                      </td>
                      <td className="py-3 pr-2">
                        <input type="text" placeholder="500 mg" className="w-full border border-gray-300 p-2 rounded outline-none print:border-none print:p-0 text-sm"/>
                      </td>
                      <td className="py-3 pr-2">
                        <select className="w-full border border-gray-300 p-2 rounded outline-none print:appearance-none print:border-none print:p-0 text-sm bg-white">
                          <option value="">Select...</option>
                          <option>1-0-1 (Twice)</option>
                          <option>1-1-1 (Thrice)</option>
                          <option>1-0-0 (Morning)</option>
                          <option>0-0-1 (Night)</option>
                          <option>SOS (As needed)</option>
                        </select>
                      </td>
                      <td className="py-3 pr-2">
                        <input type="text" placeholder="e.g. 5 Days" className="w-full border border-gray-300 p-2 rounded outline-none print:border-none print:p-0 text-sm"/>
                      </td>
                      <td className="py-3 pr-2">
                        <input type="text" placeholder="After food" className="w-full border border-gray-300 p-2 rounded outline-none print:border-none print:p-0 text-sm"/>
                      </td>
                      <td className="py-3 text-center print:hidden">
                        <button 
                          onClick={() => removeMedicine(med.id)}
                          className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded transition opacity-0 group-hover:opacity-100 focus:opacity-100"
                          title="Remove Medicine"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Add Medicine Button (Hidden on Print) */}
            <button 
              onClick={addMedicine}
              className="mt-4 flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg transition print:hidden"
            >
              <Plus size={16} className="mr-1" /> Add Medicine
            </button>
          </div>

          {/* Advice & Follow-up */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">General Advice</label>
              <textarea 
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none print:border-none print:p-0 print:resize-none text-sm"
                rows="3"
                placeholder="Drink plenty of fluids, rest for 3 days..."
              ></textarea>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Follow-up Date</label>
              <input type="date" className="w-full border border-gray-300 p-3 rounded-lg outline-none print:border-none print:p-0 text-sm" />
            </div>
          </div>

          {/* 🖨️ PRINT ONLY SIGNATURE (Hidden on screen) */}
          <div className="hidden print:block mt-16 text-right">
            <div className="inline-block text-center border-t border-gray-400 pt-2 w-48">
              <p className="font-bold text-gray-800">Dr. User Name</p>
              <p className="text-xs text-gray-500">MBBS, MD (General Medicine)</p>
              <p className="text-xs text-gray-500">Reg: MCI-44589</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PrescriptionManager;