import React, { useRef, useState } from 'react';

const ProfileCard = ({
  avatarUrl = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
  name = '',
  title = '',
  handle = '',
  status = '',
  contactText = '',
  showUserInfo = true,
  onContactClick
}) => {
  const cardRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0, rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y - rect.height / 2) / 15) * -1;
    const rotateY = (x - rect.width / 2) / 15;

    setPosition({ x, y, rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setPosition({ x: 0, y: 0, rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isHovered
          ? `perspective(1000px) rotateX(${position.rotateX}deg) rotateY(${position.rotateY}deg) scale3d(1.02, 1.02, 1.02)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out'
      }}
      className="relative w-full max-w-[340px] sm:max-w-[400px] h-[500px] sm:h-[600px] border border-white/50 rounded-2xl shadow-2xl overflow-hidden cursor-pointer group will-change-transform"
    >
      <img
        src={avatarUrl}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-500 group-hover:scale-105"
      />

      {/* Dynamic Spotlight Glare */}
      <div
        className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 250px at ${position.x}px ${position.y}px, rgba(255,255,255,0.15), transparent 80%)`
        }}
      />

      {/* User Info Overlay */}
      {showUserInfo && (
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-linear-to-t from-black via-black/80 to-transparent p-6">
          <div className="text-white flex justify-between items-center">
            <div className="flex-col">
            <h3 className="text-xl font-bold">{name}</h3>
            <p className="text-sm text-gray-300">{title}</p>
            </div>
            <div className="flex items-center justify-between mt-4">
              <div className="flex flex-col">
                <p className="text-xs text-gray-400">@{handle}</p>
                <p className="text-xs text-green-400 font-semibold">{status}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileCard;
