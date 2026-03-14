import React from 'react';
import { Bed } from 'lucide-react';

const IPDRounds = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">IPD Rounds (Inpatient)</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
             <div className="bg-blue-50 p-3 flex justify-between items-center border-b border-blue-100">
                <span className="font-bold text-blue-800 flex items-center"><Bed size={16} className="mr-2"/> Bed 20{i}</span>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Stable</span>
             </div>
             <div className="p-4">
                <h3 className="font-bold text-lg">Amit Verma</h3>
                <p className="text-sm text-gray-500 mb-2">Diagnosis: Dengue Fever</p>
                
                <div className="text-xs bg-gray-50 p-2 rounded mb-4">
                   <strong>Latest Vitals (1 hr ago):</strong><br/>
                   Temp: 99.8°F | Platelets: 45k
                </div>

                <div className="flex gap-2">
                   <button className="flex-1 bg-blue-600 text-white py-2 rounded text-sm hover:bg-blue-700">Daily Notes</button>
                   <button className="flex-1 border border-gray-300 text-gray-700 py-2 rounded text-sm hover:bg-gray-50">View Labs</button>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default IPDRounds;