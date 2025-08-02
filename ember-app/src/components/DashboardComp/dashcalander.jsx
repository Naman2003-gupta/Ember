// import React, { useState } from 'react';
// import dayjs from 'dayjs';

// const CalendarWidget = () => {
//   const [currentDate, setCurrentDate] = useState(dayjs());
//   const [completedDates, setCompletedDates] = useState([]);

//   const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
//   const month = currentDate.format('MMM YYYY');
//   const daysInMonth = currentDate.daysInMonth();

//   const isToday = (day) =>
//     currentDate.date(day).isSame(dayjs(), 'day');

//   const getFullDateKey = (day) =>
//     currentDate.date(day).format('YYYY-MM-DD');

//   const markComplete = (day) => {
//     const dateKey = getFullDateKey(day);
//     setCompletedDates((prev) =>
//       prev.includes(dateKey)
//         ? prev.filter((d) => d !== dateKey)
//         : [...prev, dateKey]
//     );
//   };

//   const goToPrevMonth = () => setCurrentDate(currentDate.subtract(1, 'month'));
//   const goToNextMonth = () => setCurrentDate(currentDate.add(1, 'month'));
//   const isCompleted = (day) => completedDates.includes(getFullDateKey(day));

//   return (
//     <div className="w-64 bg-white border-4 border-[#0081A7] rounded-xl p-5 shadow-xl font-sans">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-2">
//         <h2 className="font-medium">{month}</h2>
//         <div className="space-x-1">
//           <button
//             onClick={goToPrevMonth}
//             className="bg-[#fefddf] px-2 py-0.5 rounded-full text-xs font-semibold"
//           >
//             &lt;
//           </button>
//           <button
//             onClick={goToNextMonth}
//             className="bg-[#fefddf] px-2 py-0.5 rounded-full text-xs font-semibold"
//           >
//             &gt;
//           </button>
//         </div>
//       </div>

//       {/* Days List */}
//       <div className="overflow-y-auto max-h-72 pr-1 scrollbar-hide">
//         {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
//           const completed = isCompleted(day);
//           const today = isToday(day);
//           const weekday = daysOfWeek[dayjs(currentDate).date(day).day()];

//           return (
//             <div key={day} className="flex items-center gap-5 mb-2">
//               <div className="w-4 text-center font-medium">{weekday}</div>
//               <button
//                 onClick={() => markComplete(day)}
//                 className={`w-6 h-6 flex items-center justify-center rounded-full text-sm transition-all duration-150
//                   ${today ? 'bg-gray-400 text-white' : ''}
//                   ${completed && !today ? 'border-2 bg-green-500 text-green-700 font-semibold' : ''}
//                 `}
//               >
//                 {day}
//               </button>
//               {completed && (
//                 <span className="text-green-600 font-semibold text-xs">Completed</span>
//               )}
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default CalendarWidget;


import React, { useRef, useState } from 'react';
import dayjs from 'dayjs';

const CalendarWidget = () => {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [completedDates, setCompletedDates] = useState([]);
  const scrollRef = useRef(null);

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thr', 'Fri', 'Sat'];
  const month = currentDate.format('MMM YYYY');
  const daysInMonth = currentDate.daysInMonth();

  const isToday = (day) => currentDate.date(day).isSame(dayjs(), 'day');
  const getFullDateKey = (day) => currentDate.date(day).format('YYYY-MM-DD');

  const markComplete = (day) => {
    const dateKey = getFullDateKey(day);
    setCompletedDates((prev) =>
      prev.includes(dateKey)
        ? prev.filter((d) => d !== dateKey)
        : [...prev, dateKey]
    );
  };

  const goToPrevMonth = () => setCurrentDate(currentDate.subtract(1, 'month'));
  const goToNextMonth = () => setCurrentDate(currentDate.add(1, 'month'));
  const isCompleted = (day) => completedDates.includes(getFullDateKey(day));

  const scroll = (dir) => {
    const container = scrollRef.current;
    if (container) {
      container.scrollBy({ left: dir === 'left' ? -100 : 100, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full  md:w-64 bg-[#fff] border-4 border-[#0081A7] rounded-xl p-4 shadow-xl font-sans transition-all duration-300 overflow-hidden">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-medium text-base md:text-lg">{month}</h2>
        <div className="space-x-1">
          <button onClick={goToPrevMonth} className="bg-[#fefddf] px-2 py-0.5 rounded-full text-xs font-semibold">
            &lt;
          </button>
          <button onClick={goToNextMonth} className="bg-[#fefddf] px-2 py-0.5 rounded-full text-xs font-semibold">
            &gt;
          </button>
        </div>
      </div>

      {/* Desktop View */}
      <div className="hidden md:block max-h-72 overflow-y-auto pr-1 scrollbar-hide">
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
          const completed = isCompleted(day);
          const today = isToday(day);
          const weekday = daysOfWeek[dayjs(currentDate).date(day).day()];

          return (
            <div key={day} className="flex items-center gap-4 mb-2">
              <div className="w-6 text-center font-medium text-sm">{weekday}</div>
              <button
                onClick={() => markComplete(day)}
                className={`w-7 h-7 flex items-center justify-center rounded-full text-sm transition-all duration-150
                  ${today ? 'bg-gray-400 text-white' : ''}
                  ${completed && !today ? 'border-2 bg-green-500 text-green-700 font-semibold' : ''}
                `}
              >
                {day}
              </button>
              {completed && <span className="text-green-600 font-semibold text-xs">✓</span>}
            </div>
          );
        })}
      </div>

      {/* Mobile View */}
      <div className="md:hidden">
        <div className="flex justify-between mb-2">
          {/* <button onClick={() => scroll('left')} className="text-sm px-2 py-1 bg-[#fefddf] rounded-full">
            ◀
          </button>
          <button onClick={() => scroll('right')} className="text-sm px-2 py-1 bg-[#fefddf] rounded-full">
            ▶
          </button> */}
        </div>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto scrollbar-hide "
        >
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
            const completed = isCompleted(day);
            const today = isToday(day);
            const weekday = daysOfWeek[dayjs(currentDate).date(day).day()];

            return (
              <div
                key={day}
                className="flex flex-col items-center min-w-[30px] max-w-[60px] px-1"
              >
                <div className="text-[11px] font-semibold">{weekday}</div>
                <button
                  onClick={() => markComplete(day)}
                  className={`w-8 h-8 flex items-center justify-center rounded-full text-sm mt-1 transition-all
                    ${today ? 'bg-gray-400 text-white' : ''}
                    ${completed && !today ? 'border-2 bg-green-500 text-green-700 font-semibold' : ''}
                  `}
                >
                  {day}
                </button>
                {completed && <span className="text-green-600 font-semibold text-[10px] mt-1">✓</span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CalendarWidget;
