// utils/AnimatedEmoji.js
import React, { useEffect, useState } from 'react';
import Lottie from 'lottie-react';

const AnimatedEmoji = ({ url, selected, onClick }) => {
  const [animationData, setAnimationData] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => setAnimationData(data))
      .catch((err) => console.error('Error loading emoji:', err));
  }, [url]);

  const styles = {
    width: selected || isHovered ? 65 : 50,
    height: selected || isHovered ? 65 : 50,
    cursor: 'pointer',
    transform: selected || isHovered ? 'scale(1.1)' : 'scale(1)',
    transition: 'all 0.3s ease-in-out',
    borderRadius: '50%',
    backgroundColor: selected ? '#ffe4b5' : 'transparent',
    padding: '4px',
  };

  return React.createElement(
    'div',
    {
      style: styles,
      onClick,
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => setIsHovered(false)
    },
    animationData &&
      React.createElement(Lottie, {
        animationData,
        loop: true
      })
  );
};

export default AnimatedEmoji;
