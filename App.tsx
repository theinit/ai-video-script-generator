
import React, { useState } from 'react';
import { AppState, Story, Scene } from './types';
import { generateScriptFromStory } from './services/geminiService';
import Header from './components/Header';
import StartScreen from './components/StartScreen';
import StoryInput from './components/StoryInput';
import LoadingScreen from './components/LoadingScreen';
import ScriptDisplay from './components/ScriptDisplay';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.START);
  const [initialImage, setInitialImage] = useState<string | null>(null);
  const [story, setStory] = useState<Story>({ inicio: '', nudo: '', desenlace: '' });
  const [script, setScript] = useState<Scene[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleStart = (image: string) => {
    setInitialImage(image);
    setAppState(AppState.STORY_INPUT);
  };

  const handleStorySubmit = async (submittedStory: Story) => {
    if (!initialImage) {
      setError('An initial image is required to generate the script.');
      return;
    }
    setStory(submittedStory);
    setAppState(AppState.GENERATING_SCRIPT);
    setError(null);
    try {
      const generatedScript = await generateScriptFromStory(submittedStory, initialImage);
      setScript(generatedScript);
      setAppState(AppState.SCRIPT_VIEW);
    } catch (err) {
      console.error(err);
      setError('Failed to generate the script. Please try again.');
      setAppState(AppState.STORY_INPUT);
    }
  };

  const handleReset = () => {
    setAppState(AppState.START);
    setInitialImage(null);
    setStory({ inicio: '', nudo: '', desenlace: '' });
    setScript([]);
    setError(null);
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.START:
        return <StartScreen onStart={handleStart} />;
      case AppState.STORY_INPUT:
        return (
            <div className="w-full max-w-4xl mx-auto">
                <div className="bg-gray-800 rounded-lg shadow-xl p-6 mb-6">
                    <h2 className="text-xl font-bold text-purple-400 mb-4">Initial Image</h2>
                    <img src={initialImage!} alt="Initial scene" className="rounded-lg max-h-64 mx-auto" />
                </div>
                <StoryInput onSubmit={handleStorySubmit} />
                {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
            </div>
        );
      case AppState.GENERATING_SCRIPT:
        return <LoadingScreen />;
      case AppState.SCRIPT_VIEW:
        return <ScriptDisplay script={script} initialImage={initialImage!} onReset={handleReset} />;
      default:
        return <StartScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8 flex flex-col items-center">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
