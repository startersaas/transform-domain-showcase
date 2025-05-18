
import React from 'react';

interface AnimatedBackgroundProps {
  children: React.ReactNode;
}

const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* UFO Background Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-70 animate-pulse-slow"
        style={{
          backgroundImage: "url('/lovable-uploads/612f7b9a-5e2a-45ff-b647-9b7731838935.png')",
          transform: "scale(1.1)",
        }}
      />
      
      {/* Target/Scope Background Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50 animate-spin-slow"
        style={{
          backgroundImage: "url('/lovable-uploads/51eedbfb-4a48-410b-a0a8-b85c6e892554.png')",
          backgroundBlendMode: "screen",
        }}
      />
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/30 to-black/80" />
      
      {/* Content Container */}
      <div className="relative z-10 container mx-auto py-10">
        {children}
      </div>
    </div>
  );
};

export default AnimatedBackground;
