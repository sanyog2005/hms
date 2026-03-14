import React from 'react';
import { Search } from 'lucide-react';

const EnquiryVisitor = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Helpdesk & Visitor Pass</h1>
      
      <div className="bg-white p-6 rounded shadow mb-8">
        <h3 className="font-bold text-lg mb-4">Patient Enquiry (Find Room No)</h3>
        <div className="flex space-x-4">
          <input type="text" placeholder="Enter Patient Name..." className="flex-1 border p-2 rounded" />
          <button className="bg-blue-600 text-white px-6 py-2 rounded flex items-center">
            <Search size={18} className="mr-2" /> Find
          </button>
        </div>
        <div className="mt-4 p-4 bg-gray-50 rounded border text-center text-gray-500">
           Search results will appear here...
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h3 className="font-bold text-lg mb-4">Issue Visitor Pass</h3>
        <div className="grid grid-cols-2 gap-4">
           <input type="text" placeholder="Visitor Name" className="border p-2 rounded" />
           <input type="text" placeholder="Visiting Patient ID" className="border p-2 rounded" />
           <input type="text" placeholder="Mobile No" className="border p-2 rounded" />
           <select className="border p-2 rounded">
             <option>1 Hour Pass</option>
             <option>2 Hour Pass</option>
             <option>Attendant Pass (24 Hrs)</option>
           </select>
        </div>
        <button className="mt-4 bg-green-600 text-white px-6 py-2 rounded">Print Pass</button>
      </div>
    </div>
  );
};
export default EnquiryVisitor;