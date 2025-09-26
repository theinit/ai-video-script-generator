
import React, { useState } from 'react';
import { Story } from '../types';

interface StoryInputProps {
  onSubmit: (story: Story) => void;
}

const StoryInput: React.FC<StoryInputProps> = ({ onSubmit }) => {
  const [story, setStory] = useState<Story>({ inicio: '', nudo: '', desenlace: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(story);
  };
  
  const isFormValid = story.inicio.trim() && story.nudo.trim() && story.desenlace.trim();

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl p-8 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 space-y-6">
        <h2 className="text-3xl font-bold text-center mb-4 text-purple-300">Outline Your Video's Story</h2>
        <div className="space-y-6">
            <div>
                <label htmlFor="inicio" className="block text-lg font-medium text-purple-400 mb-2">Beginning (Inicio)</label>
                <textarea
                    id="inicio"
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all"
                    placeholder="Introduce the characters and the setting..."
                    value={story.inicio}
                    onChange={(e) => setStory({ ...story, inicio: e.target.value })}
                />
            </div>
            <div>
                <label htmlFor="nudo" className="block text-lg font-medium text-purple-400 mb-2">Middle (Nudo)</label>
                <textarea
                    id="nudo"
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all"
                    placeholder="Describe the main conflict or challenge..."
                    value={story.nudo}
                    onChange={(e) => setStory({ ...story, nudo: e.target.value })}
                />
            </div>
            <div>
                <label htmlFor="desenlace" className="block text-lg font-medium text-purple-400 mb-2">End (Desenlace)</label>
                <textarea
                    id="desenlace"
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all"
                    placeholder="Explain how the story resolves..."
                    value={story.desenlace}
                    onChange={(e) => setStory({ ...story, desenlace: e.target.value })}
                />
            </div>
        </div>
      <button
        type="submit"
        disabled={!isFormValid}
        className="w-full mt-6 px-6 py-4 bg-purple-600 text-white text-xl font-bold rounded-lg hover:bg-purple-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
      >
        Generate Script
      </button>
    </form>
  );
};

export default StoryInput;
