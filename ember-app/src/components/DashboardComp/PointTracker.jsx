import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { Star } from 'lucide-react';

const MySwal = withReactContent(Swal);

const PointTracker = ({ points = 0, total = 5 }) => {
  const radius = 30;
  const strokeWidth = 6;
  const center = 40;
  const circumference = 2 * Math.PI * radius;

  const [progress, setProgress] = useState(0);
  const [clipHeight, setClipHeight] = useState(0);

  // Show SweetAlert with GIF when user reaches max points
  useEffect(() => {
    if (points >= total) {
      MySwal.fire({
        title: '🎉 Congratulations!',
        html: `<p>You reached the max points!</p>`,
        imageUrl: 'animations/Starrating.gif', // Replace with your own GIF if needed
        imageWidth: 200,
        imageHeight: 200,
        confirmButtonColor: '#0081A7',
        confirmButtonText: 'Awesome!',
        background: '#fff',
      });
    }
  }, [points, total]);

  // Animate star fill and circular progress
  useEffect(() => {
    const progressValue = (points / total) * circumference;
    setProgress(progressValue);

    let start = 0;
    const end = (points / total) * 100;
    const step = () => {
      start += 1;
      if (start <= end) {
        setClipHeight(start);
        requestAnimationFrame(step);
      } else {
        setClipHeight(end);
      }
    };
    step();
  }, [points, total, circumference]);

  return (
    <div className="bg-white border-4 border-[#0081A7] rounded-xl p-4 shadow-md w-full max-w-xl font-sans">
      <h2 className="text-lg font-bold text-black mb-4">Your Progress</h2>

      <div className="flex items-center justify-between">
        {/* Animated star */}
        <div className="relative w-12 h-12">
          <Star className="text-gray-300 w-full h-full" />
          <div
            className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none"
            style={{
              clipPath: `inset(${100 - clipHeight}% 0 0 0)`,
              transition: 'clip-path 0.3s ease-out',
            }}
          >
            <Star className="w-full h-full text-[#f59e0b]" fill="#f59e0b" />
          </div>
          <p className="text-[#f59e0b] font-bold text-sm absolute left-14 top-2">
            {points} pts
          </p>
        </div>

        {/* Circular progress bar */}
        <svg width="80" height="80" className="rotate-[-90deg]">
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#f59e0b"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.6s ease' }}
          />
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="14"
            fill="#000"
            transform="rotate(90, 40, 40)"
          >
            {points}/{total}
          </text>
        </svg>
      </div>
    </div>
  );
};

export default PointTracker;
