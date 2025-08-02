import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Bot,
  ChevronDown,
  MessageCircle,
  Search,
  Clock
} from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';

const Dashsidebar = () => {
  const location = useLocation(); // ✅ Get current route
  const [showSubMenu, setShowSubMenu] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);

      if (!mobile) {
        setShowSubMenu(true);
      } else {
        setShowSubMenu(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="w-full md:w-64 bg-[#ffdaba] border-4 border-[#0081A7] rounded-xl p-5 shadow-xl font-sans transition-all duration-300">
      <h1
        className="text-3xl font-normal tracking-[0.1em] mb-8 text-center text-black"
        style={{ fontFamily: 'Just Cosmic' }}
      >
       <NavLink to="/"> EMBER
        </NavLink>
      </h1>

      {/* Dashboard Link */}
      <NavLink
        to="/dashboard"
        className="flex items-start gap-1 text-black font-semibold mb-4 hover:underline transition-all"
      >
        <LayoutDashboard size={20} />
        <span className="text-base">Dashboard</span>
      </NavLink>

      {/* AI Chatbot Section */}
      <div className="mb-4">
        <button
          className="flex items-start justify-between w-full text-black font-medium focus:outline-none hover:underline"
          onClick={() => isMobile && setShowSubMenu(!showSubMenu)}
        >
          <span className="flex items-center gap-1">
            <Bot size={20} />
            <span className="text-base">AIChatbot</span>
          </span>
          <ChevronDown
            size={20}
            className={`transform transition duration-200 ${showSubMenu ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Submenu */}
        {showSubMenu && (
          <div className="ml-6 mt-3 flex flex-col gap-3 text-sm text-gray-800">
            <NavLink to="/chat" className="flex items-center gap-2 hover:text-black">
              <MessageCircle size={16} />
              New chat
            </NavLink>
            <NavLink to="/chat/search" className="flex items-center gap-2 hover:text-black">
              <Search size={16} />
              Search chats
            </NavLink>
          </div>
        )}
      </div>

      {/* ✅ Previous Chat Section - Only for /chat route */}
      {location.pathname === '/chat' && (
        <div className="ml-2 mt-5">
          <h3 className="text-black font-semibold text-sm mb-2 flex items-center gap-1">
            <Clock size={16} />
            Previous Chats
          </h3>
          <ul className="text-sm text-gray-700 space-y-2 pl-3">
            {/* Replace with dynamic list later */}
            <li className="hover:underline cursor-pointer">Chat on July 16</li>
            <li className="hover:underline cursor-pointer">Meeting Bot Query</li>
            <li className="hover:underline cursor-pointer">Weekly Summary</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Dashsidebar;
