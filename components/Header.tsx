
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm shadow-lg w-full p-4 border-b border-gray-700">
      <div className="container mx-auto flex items-center justify-center">
        <h1 className="text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          AI Video Script Generator
        </h1>
      </div>
    </header>
  );
};

export default Header;
