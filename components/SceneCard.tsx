
import React, { useState } from 'react';
import { Scene } from '../types';

interface SceneCardProps {
  scene: Scene;
}

const CopyIcon: React.FC<{className: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const CheckIcon: React.FC<{className: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);


const SceneCard: React.FC<SceneCardProps> = ({ scene }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(scene.promptForVideoAI);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 bg-gray-800">
                <h3 className="text-2xl font-bold text-purple-400">Scene {scene.sceneNumber}</h3>
                <p className="text-gray-300 mt-2">{scene.description}</p>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="space-y-2">
                    <h4 className="font-semibold text-gray-400">Initial Image</h4>
                    <img src={scene.initialImage} alt={`Scene ${scene.sceneNumber} initial`} className="rounded-lg w-full aspect-video object-cover shadow-lg" />
                </div>
                <div className="space-y-2">
                    <h4 className="font-semibold text-gray-400">Final Image</h4>
                    <img src={scene.finalImage} alt={`Scene ${scene.sceneNumber} final`} className="rounded-lg w-full aspect-video object-cover shadow-lg" />
                </div>
            </div>

            <div className="p-6 border-t border-gray-700">
                <label className="block text-sm font-medium text-gray-400 mb-2">Video AI Prompt</label>
                <div className="relative">
                    <p className="bg-gray-900 rounded-md p-4 pr-12 text-gray-200 font-mono text-sm">
                        {scene.promptForVideoAI}
                    </p>
                    <button 
                        onClick={handleCopy} 
                        className="absolute top-2 right-2 p-2 rounded-md bg-gray-700 hover:bg-gray-600 text-gray-300 transition-colors"
                        aria-label="Copy prompt"
                    >
                        {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5" />}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SceneCard;
