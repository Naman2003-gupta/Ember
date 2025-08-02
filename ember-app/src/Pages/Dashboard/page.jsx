// import React from 'react';
// import Dashsidebar from '../../components/DashboardComp/dashsidebar';
// import Dashcalander from '../../components/DashboardComp/dashcalander';
// import MoodTracker from '../../components/DashboardComp/MoodTracker';
// import AIRecommendations from '../../components/DashboardComp/AIRecommendations';
// import EmergencyHelp from '../../components/DashboardComp/EmergencyHelp';
// import PreviousChats from '../../components/DashboardComp/PreviousChats';

// const DashboardLayout = () => {
//   return (
//     <div className="min-h-screen bg-[#fdfcdc] p-4 md:p-6 flex flex-col lg:flex-row gap-6 font-sans">
//       {/* Sidebar and Calendar - Left Column */}
//       <div className="w-full lg:w-[250px] flex flex-col gap-6">
//         <Dashsidebar />
//         <Dashcalander />
//       </div>

//       {/* Main Content Grid */}
//       <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Left Column */}
//         <div className="flex flex-col gap-6">
//           <MoodTracker />
//           <EmergencyHelp />
          
//         </div>

//         {/* Right Column */}
//        <div className="flex flex-col justify gap-6">
//   <AIRecommendations />
//   <PreviousChats />
// </div>

//       </div>
//     </div>
//   );
// };

// export default DashboardLayout;


// import React, { useState } from 'react';
// import Dashsidebar from '../../components/DashboardComp/dashsidebar';
// import Dashcalander from '../../components/DashboardComp/dashcalander';
// import MoodTracker from '../../components/DashboardComp/MoodTracker';
// import AIRecommendations from '../../components/DashboardComp/AIRecommendations';
// import EmergencyHelp from '../../components/DashboardComp/EmergencyHelp';
// import PreviousChats from '../../components/DashboardComp/PreviousChats';
// import PointTracker from '../../components/DashboardComp/PointTracker'; // ✅ Import PointTracker

// const DashboardLayout = () => {
//   const [points, setPoints] = useState(0); // ✅ Points state

//   const handlePointEarned = () => {
//     setPoints((prev) => prev + 1); // Increment points
//   };

//   return (
//     <div className="min-h-screen bg-[#fdfcdc] p-4 md:p-6 flex flex-col lg:flex-row gap-6 font-sans">
//       {/* Sidebar and Calendar - Left Column */}
//       <div className="w-full lg:w-[250px] flex flex-col gap-6">
//         <Dashsidebar />
//         <Dashcalander />
//       </div>

//       {/* Main Content Grid */}
//       <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Left Column */}
//         <div className="flex flex-col gap-6">
//           <MoodTracker />
//           <EmergencyHelp />
//         </div>

//         {/* Right Column */}
//         <div className="flex flex-col gap-5 "> {/* ✅ fixed "justify" */}
          
//           <AIRecommendations onPointEarned={handlePointEarned} />
//           <PointTracker points={points} />
//           <PreviousChats />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DashboardLayout;
import React, { useState } from 'react';
import { Mic } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Typewriter from 'typewriter-effect';

import Dashsidebar from '../../components/DashboardComp/dashsidebar';
import Dashcalander from '../../components/DashboardComp/dashcalander';
import MoodTracker from '../../components/DashboardComp/MoodTracker';
import AIRecommendations from '../../components/DashboardComp/AIRecommendations';
import EmergencyHelp from '../../components/DashboardComp/EmergencyHelp';
import PreviousChats from '../../components/DashboardComp/PreviousChats';
import PointTracker from '../../components/DashboardComp/PointTracker';

const DashboardLayout = () => {
  const [points, setPoints] = useState(0);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handlePointEarned = () => {
    setPoints((prev) => prev + 1);
  };

  const prompts = [
    "How are you feeling today?",
    "Feeling low or anxious?",
    "Need a calming technique?",
    "Want to track your mood?",
    "Struggling with thoughts?",
    "Need instant support?",
    "Try expressing how you feel",
  ];

  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/chat?message=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfcdc] flex flex-col lg:flex-row overflow-hidden p-4 md:p-6">
      {/* Sidebar and Calendar */}
      <aside className="w-full flex flex-row gap-4 lg:flex-col lg:w-[260px] lg:mr-4 mb-4 lg:mb-0 px-2 sm:px-4 md:px-6">
        <Dashsidebar />
        <Dashcalander />
      </aside>

      {/* Main Section */}
      <main className="flex-1 overflow-y-auto px-2 sm:px-4 md:px-6">
        <div className="max-w-screen-xl flex flex-col gap-2">

          {/* Grid Section */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-4">
              <MoodTracker />
              <EmergencyHelp />
            </div>

            <div className="flex flex-col gap-4">
              <AIRecommendations onPointEarned={handlePointEarned} />
              <PointTracker points={points} />
              <PreviousChats />
            </div>
          </section>

          {/* Search Bar */}
          <section className="mt-4 sm:mt-6 flex justify-center">
            <div className="flex items-center w-full max-w-full bg-[#ffdaba] border-4 border-[#0081A7] rounded-full overflow-hidden pl-3 pr-2 py-2 relative">

              {/* Typewriter Placeholder */}
              {!query && (
                <div className="absolute left-4 sm:left-6 text-sm sm:text-base text-gray-500 pointer-events-none z-10">
                  <Typewriter
                    options={{
                      strings: prompts,
                      autoStart: true,
                      loop: true,
                      delay: 60,
                      deleteSpeed: 30,
                      pauseFor: 1800,
                    }}
                  />
                </div>
              )}

              {/* Input */}
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type here..."
                className="flex-grow bg-transparent outline-none text-gray-700 placeholder-transparent text-sm sm:text-base px-1 py-2 z-20"
              />

              {/* Mic */}
              <button className="w-9 h-9 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center mx-1 sm:mx-2">
                <Mic className="w-5 h-5 text-[#0081A7]" />
              </button>

              {/* Desktop Search */}
              <button
                onClick={handleSearch}
                className="hidden md:block bg-[#0081A7] text-white text-sm px-6 h-10 rounded-full hover:bg-[#006b8c] transition-all"
              >
                Search
              </button>

              {/* Mobile Search */}
              <button
                onClick={handleSearch}
                className="md:hidden bg-[#0081A7] text-white w-10 h-10 rounded-full flex justify-center items-center hover:bg-[#006b8c] transition-all"
              >
                <img
                  src="images/search.png"
                  alt="Search"
                  className="w-5 h-5 object-contain"
                />
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
