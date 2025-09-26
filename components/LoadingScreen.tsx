
import React, { useState, useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';

const messages = [
  "Warming up the AI's imagination...",
  "Generating creative sparks...",
  "Directing the digital actors...",
  "Visualizing the scenes...",
  "This can take a minute, great stories need time...",
  "Rendering initial and final frames...",
  "Crafting the perfect prompts...",
];

const LoadingScreen: React.FC = () => {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center p-8 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700">
            <LoadingSpinner />
            <h2 className="text-2xl font-bold text-purple-300 mt-6">Generating Your Script</h2>
            <p className="text-gray-400 mt-2 text-center transition-opacity duration-500">{messages[messageIndex]}</p>
        </div>
    );
};

export default LoadingScreen;
