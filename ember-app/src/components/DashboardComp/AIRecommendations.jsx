import React, { useState } from 'react';
import {
  MoreVertical,
  Music,
  Droplet,
  Footprints,
  Check,
  Heart,
  BookOpen
} from 'lucide-react';

const initialRecommendations = [
  {
    id: 1,
    icon: <Footprints className="w-5 h-5 text-[#60c658]" />,
    text: <>Add a <strong>short walk</strong> this evening to reach your steps</>,
    completed: false
  },
  {
    id: 2,
    icon: <Droplet className="w-5 h-5 text-[#60c658]" />,
    text: <>Drink <strong>1 more glass of water</strong> to meet your goal</>,
    completed: false
  },
  {
    id: 3,
    icon: <Music className="w-5 h-5 text-[#60c658]" />,
    text: <>Listen to <strong>calming music</strong> for a quick mental refresh</>,
    completed: false
  },
  {
    id: 4,
    icon: <Heart className="w-5 h-5 text-[#60c658]" />,
    text: <>Try a <strong>5-minute deep breathing</strong> exercise to relax</>,
    completed: false
  },
  {
    id: 5,
    icon: <BookOpen className="w-5 h-5 text-[#60c658]" />,
    text: <>Read <strong>1 page of a book</strong> to unwind your mind</>,
    completed: false
  }
];

const AIRecommendations = ({ onPointEarned }) => {
  const [recommendations, setRecommendations] = useState(initialRecommendations);

  const markComplete = (id) => {
    const updated = recommendations.map((item) => {
      if (item.id === id && !item.completed) {
        onPointEarned(); // ✅ Trigger point addition
        return { ...item, completed: true };
      }
      return item;
    });

    setRecommendations(updated);
  };

  return (
    <div className="m-w-full bg-white border-4 border-[#0081A7] rounded-xl p-6 shadow-md w-full max-w-xl font-sans">
     <h2 className="text-lg font-bold text-black mb-4 inline-flex items-center gap-2">
  Today's AI Recommendations
  <video
    src="/animations/AISearching1.mp4"
    autoPlay
    loop
    muted
    playsInline
    className="w-16 h-16 sm:w-8 sm:h-8 md:w-10 md:h-10 object-contain align-middle"
  />
</h2>




      <ul className="space-y-3">
        {recommendations.map((item) => (
          <li key={item.id} className="flex justify-between items-start gap-2">
            <div className="flex items-start gap-3">
              {item.completed ? (
                <Check className="w-5 h-5 text-green-600 mt-0.5" />
              ) : (
                item.icon
              )}
              <p
                className={`text-sm ${
                  item.completed ? 'line-through text-gray-400' : 'text-gray-700'
                }`}
              >
                {item.text}
              </p>
            </div>
            {!item.completed ? (
              <button
                onClick={() => markComplete(item.id)}
                className="text-xs bg-[#fefddf] text-black px-3 py-1 rounded-full hover:bg-[#eeeaa5] transition"
              >
                Mark as Complete
              </button>
            ) : (
              <MoreVertical className="w-5 h-5 text-gray-400" />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AIRecommendations;
