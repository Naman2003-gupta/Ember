import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const PreviousChats = () => {
  // eslint-disable-next-line no-unused-vars
  const [chats, setChats] = useState([]); // future dynamic chat messages

  return (
    <div className="w-full max-w-xl bg-white border-4 border-[#0081A7] rounded-xl p-6 shadow-md font-sans text-sm max-w-md w-full ">
      <h2 className="text-lg font-bold mb-4 text-black flex items-center gap-1">
        Previous chats
        <ChevronDown className="w-4 h-4 text-gray-500" />
      </h2>

      {chats.length === 0 ? (
        <p className="text-gray-500 italic text-sm">No previous chats found</p>
      ) : (
        <ul className="space-y-2 text-black">
          {chats.map((chat, idx) => (
            <li
              key={idx}
              className="bg-[#fefddf] px-4 py-2 rounded-md shadow-sm hover:bg-[#fff5c2] transition-all"
            >
              {chat}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PreviousChats;
