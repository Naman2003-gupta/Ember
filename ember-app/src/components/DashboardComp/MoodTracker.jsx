import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AnimatedLottieEmoji from '../../utils/AnimatedEmoji';

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [moodText, setMoodText] = useState('');
  const [username, setUsername] = useState('Loading...');

  const emojiList = [
    { mood: 'angry', url: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f620/lottie.json' },
    { mood: 'sad', url: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f61f/lottie.json' },
    { mood: 'cry', url: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f622/lottie.json' },
    { mood: 'meh', url: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f610/lottie.json' },
    { mood: 'happy', url: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f600/lottie.json' },
  ];

  useEffect(() => {
    const fetchUsername = async () => {
      try {
        const token = localStorage.getItem('token');
        console.log('Token found:', !!token); // Debug

        if (!token) {
          console.warn('Token not found in localStorage');
          setUsername('Guest');
          return;
        }

        console.log('Making profile request...'); // Debug

        const response = await axios.get('http://localhost:5000/api/Auth/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log('Profile response:', response.data); // Debug

        if (response.data && response.data.username) {
          setUsername(response.data.username);
        } else {
          console.warn('No username in response');
          setUsername('User');
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        console.error('Error details:', error.response?.data); // More debug info
        
        // If token is invalid, clear it and set default username
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          setUsername('Guest');
        } else {
          setUsername('User');
        }
      }
    };

    fetchUsername();
  }, []);

  const handleSubmit = async () => {
    if (selectedMood === null) {
      alert("Please select a mood emoji.");
      return;
    }

    const mood = emojiList[selectedMood].mood;
    const date = new Date().toISOString().split("T")[0];

    try {
      const token = localStorage.getItem('token');

      const response = await axios.post("http://localhost:5000/api/mood/set", {
        userId: username,
        mood,
        date,
        text: moodText,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(response.data);
      alert("✅ Mood Updated!");
      setMoodText('');
    } catch (err) {
      console.error("Failed to update mood:", err);
      alert("❌ Failed to update mood.");
    }
  };

  return (
    <div className="w-full max-w-full bg-[#fff8e3] border-4 border-[#0081A7] rounded-xl px-4 py-2 shadow-md text-sm font-sans">
      {/* Header: Username + GIF */}
      <div className="flex justify-between mb-3">
        <div>
          <p className="text-[36px] font-bold text-gray-600">
            <span className="text-red-600 font-bold">{username}</span>
          </p>
          <p className="text-gray-700 text-sm">Welcome to Ember – AI Chatbot</p>
          <h2 className="text-xl font-bold mt-4 mb-3 text-black">
            How are you feeling right now?
          </h2>
        </div>

        {/* Display GIF */}
        <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-[60px] md:h-[60px] lg:w-[72px] lg:h-[72px] xl:w-[80px] xl:h-[80px] 2xl:w-[160px] 2xl:h-[160px] rounded-full overflow-hidden">
          <img
            src="/animations/Dancecat.gif"
            alt="Animated Cat"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Mood Emojis */}
      <div className="flex justify-between text-3xl mb-5 px-2">
        {emojiList.map((item, index) => (
          <AnimatedLottieEmoji
            key={index}
            url={item.url}
            selected={selectedMood === index}
            onClick={() => setSelectedMood(index)}
          />
        ))}
      </div>

      {/* Mood Input */}
      <input
        type="text"
        value={moodText}
        onChange={(e) => setMoodText(e.target.value)}
        placeholder="Write how you're feeling..."
        className="w-full px-4 py-2 rounded-full border-2 border-[#007ea3] bg-[#ffdaba] text-black outline-none mb-4 placeholder:text-gray-600"
      />

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        className="w-full bg-[#007ea3] text-white font-semibold py-2 rounded-full hover:bg-[#00608a] transition-all"
      >
        Update Mood
      </button>
    </div>
  );
};

export default MoodTracker;