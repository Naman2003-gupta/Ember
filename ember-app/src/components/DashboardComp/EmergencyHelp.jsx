import React from 'react';
import { Phone } from 'lucide-react';

const EmergencyHelp = () => {
  return (
    <div className="w-full max-w-full  bg-white border-4 border-[#0081A7] rounded-xl p-6 shadow-md font-sans text-sm flex flex-col justify-between gap-4 ">
      
      {/* Top Section: Text and GIF side by side */}
      <div className="flex flex-row items-center justify-between gap-4">
        
        {/* Left: Text content */}
        <div className="w-full space-y-3 text-left">
          <h2 className="text-xl md:text-2xl font-bold text-black flex items-center gap-2">
            <span role="img" aria-label="alert">🆘</span> Emergency Help!
          </h2>
          <p className="text-gray-700 text-sm md:text-base">
            If you are in crisis or need urgent support,please reach out immediately.
          </p>
          <p className="flex items-center gap-2 text-black text-sm md:text-base">
            <span role="img" aria-label="call">🆘</span> Call Helpline: xxxxx-xxxxx
          </p>
          <p className="flex items-center gap-2 text-black text-sm md:text-base">
            <Phone className="w-4 h-4" /> Text Crisis Line: xxxxx-xxxxx
          </p>
        </div>

        {/* Right: GIF (always horizontal aligned) */}
        {/* <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-[90px] md:h-[90px] lg:w-[110px] lg:h-[110px] 2xl:w-[48px] 2xl:h-[48px] rounded-full overflow-hidden shrink-0">
          <img
            src="/animations/sos.gif"
            alt="Sos"
            className="w-full h-full object-cover"
          />
        </div> */}
      </div>

      {/* Bottom Button: Always at the bottom */}
      <div className="w-full">
        <button className="w-full bg-red-600 text-white py-2 rounded-full hover:bg-red-700 transition-all text-sm font-semibold">
          Avail Emergency
        </button>
      </div>
    </div>
  );
};

export default EmergencyHelp;
