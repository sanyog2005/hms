import React from 'react';

const DischargeSummary = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Create Discharge Summary</h1>
      <div className="bg-white p-8 rounded shadow max-w-4xl mx-auto border">
         <div className="text-center border-b pb-6 mb-6">
            <h2 className="text-3xl font-bold text-blue-900">MediCare Hospital</h2>
            <p className="text-gray-500">Discharge Summary Report</p>
         </div>

         <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
               <label className="block text-sm font-bold text-gray-700">Date of Admission</label>
               <input type="date" className="w-full border p-2 rounded" />
            </div>
            <div>
               <label className="block text-sm font-bold text-gray-700">Date of Discharge</label>
               <input type="date" className="w-full border p-2 rounded" />
            </div>
         </div>

         <div className="space-y-4 mb-8">
            <div>
               <label className="block text-sm font-bold text-gray-700 mb-1">Final Diagnosis</label>
               <input type="text" className="w-full border p-2 rounded" placeholder="e.g. Acute Gastroenteritis" />
            </div>
            <div>
               <label className="block text-sm font-bold text-gray-700 mb-1">Treatment Given</label>
               <textarea className="w-full border p-2 rounded h-24" placeholder="IV Fluids, Antibiotics..."></textarea>
            </div>
            <div>
               <label className="block text-sm font-bold text-gray-700 mb-1">Discharge Advice / Medication</label>
               <textarea className="w-full border p-2 rounded h-24"></textarea>
            </div>
         </div>

         <button className="w-full bg-green-600 text-white py-3 rounded font-bold shadow hover:bg-green-700">
            Sign & Generate PDF
         </button>
      </div>
    </div>
  );
};
export default DischargeSummary;