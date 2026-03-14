import React from 'react';
import { Video, Mic, PhoneOff, MessageSquare } from 'lucide-react';

const Teleconsultation = () => {
  return (
    <div className="p-4 h-[calc(100vh-80px)] flex gap-4">
       {/* Video Area */}
       <div className="flex-1 bg-black rounded-lg relative overflow-hidden flex items-center justify-center">
          <p className="text-gray-500">Patient Video Feed Loading...</p>
          
          {/* Controls Overlay */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-4 bg-gray-900/80 p-3 rounded-full">
             <button className="p-3 bg-gray-700 rounded-full text-white hover:bg-gray-600"><Mic size={20}/></button>
             <button className="p-3 bg-gray-700 rounded-full text-white hover:bg-gray-600"><Video size={20}/></button>
             <button className="p-3 bg-red-600 rounded-full text-white hover:bg-red-700"><PhoneOff size={20}/></button>
          </div>
       </div>

       {/* Side Panel */}
       <div className="w-80 flex flex-col gap-4">
          <div className="bg-white p-4 rounded shadow flex-1">
             <h3 className="font-bold border-b pb-2 mb-2">Patient Details</h3>
             <p className="text-sm">Name: Sunita Devi</p>
             <p className="text-sm text-gray-500">Complaint: Skin Rash</p>
          </div>
          <div className="bg-white p-4 rounded shadow h-1/2 flex flex-col">
             <h3 className="font-bold border-b pb-2 mb-2 flex items-center"><MessageSquare size={16} className="mr-2"/> Chat</h3>
             <div className="flex-1 bg-gray-50 mb-2 rounded"></div>
             <input type="text" placeholder="Type message..." className="border p-2 rounded text-sm"/>
          </div>
       </div>
    </div>
  );
};
export default Teleconsultation;