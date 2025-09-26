
import React, { useState } from 'react';
import ImageGenerator from './ImageGenerator';
import ImageUploader from './ImageUploader';

interface StartScreenProps {
  onStart: (imageBase64: string) => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [activeTab, setActiveTab] = useState<'generate' | 'upload'>('generate');

  return (
    <div className="w-full max-w-2xl p-8 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700">
      <h2 className="text-3xl font-bold text-center mb-2 text-purple-300">Begin Your Story</h2>
      <p className="text-center text-gray-400 mb-6">Start by creating or uploading an initial image for your video.</p>
      
      <div className="flex justify-center border-b border-gray-600 mb-6">
        <button
          onClick={() => setActiveTab('generate')}
          className={`px-6 py-2 text-lg font-medium transition-colors duration-300 ${activeTab === 'generate' ? 'border-b-2 border-purple-400 text-white' : 'text-gray-400 hover:text-white'}`}
        >
          Generate with AI
        </button>
        <button
          onClick={() => setActiveTab('upload')}
          className={`px-6 py-2 text-lg font-medium transition-colors duration-300 ${activeTab === 'upload' ? 'border-b-2 border-purple-400 text-white' : 'text-gray-400 hover:text-white'}`}
        >
          Upload Image
        </button>
      </div>

      <div>
        {activeTab === 'generate' && <ImageGenerator onImageGenerated={onStart} />}
        {activeTab === 'upload' && <ImageUploader onImageUploaded={onStart} />}
      </div>
    </div>
  );
};

export default StartScreen;
