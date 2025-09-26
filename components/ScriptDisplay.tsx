
import React from 'react';
import { Scene } from '../types';
import SceneCard from './SceneCard';

interface ScriptDisplayProps {
  script: Scene[];
  initialImage: string;
  onReset: () => void;
}

const ScriptDisplay: React.FC<ScriptDisplayProps> = ({ script, initialImage, onReset }) => {
  return (
    <div className="w-full max-w-6xl">
        <div className="text-center mb-8">
            <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Your Video Script is Ready!</h2>
            <p className="text-gray-400 mt-2">Here are the scenes, images, and prompts for your AI video generator.</p>
        </div>
        
        {/* Initial Image Display */}
        <div className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl overflow-hidden mb-8">
            <div className="p-6 bg-gray-800">
                <h3 className="text-2xl font-bold text-purple-400 text-center">Initial Reference Image</h3>
                <p className="text-gray-300 mt-2 text-center">This is the base image that defines the style and main character for all scenes</p>
            </div>
            <div className="p-6 flex justify-center">
                <img 
                    src={initialImage} 
                    alt="Initial reference image" 
                    className="rounded-lg max-h-80 max-w-full object-contain shadow-lg border border-gray-600" 
                />
            </div>
        </div>
        
      <div className="space-y-8">
        {script.map((scene) => (
          <SceneCard key={scene.sceneNumber} scene={scene} />
        ))}
      </div>
      <div className="text-center mt-12">
        <button
          onClick={onReset}
          className="px-8 py-3 bg-gray-700 text-white font-bold rounded-lg hover:bg-gray-600 transition-all duration-300"
        >
          Start a New Project
        </button>
      </div>
    </div>
  );
};

export default ScriptDisplay;
