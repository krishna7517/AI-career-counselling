import React, { useState, useCallback } from 'react';
import { UserInputForm } from './components/UserInputForm';
import { RoadmapDisplay } from './components/RoadmapDisplay';
import { Chat } from './components/Chat';
import { Header } from './components/Header';
import { generateRoadmap, startChat } from './services/geminiService';
import type { Roadmap, UserProfile, ChatSession } from './types';

function App() {
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chatSession, setChatSession] = useState<ChatSession | null>(null);

  const handleFormSubmit = useCallback(async (profile: UserProfile) => {
    setIsLoading(true);
    setError(null);
    setRoadmap(null);
    setChatSession(null);

    try {
      const newRoadmap = await generateRoadmap(profile);
      setRoadmap(newRoadmap);
      const session = startChat(newRoadmap, profile);
      setChatSession(session);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleStartNewJourney = () => {
    setRoadmap(null);
    setChatSession(null);
    setError(null);
    setIsLoading(false);
  };

  const renderContent = () => {
    if (isLoading && !roadmap) {
      return (
        <div className="grid lg:grid-cols-2 gap-8">
          <RoadmapDisplay roadmap={null} isLoading={true} />
          <div className="hidden lg:block h-[calc(100vh-10rem)] bg-slate-800/50 border border-slate-700 rounded-xl animate-pulse"></div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center justify-center min-h-[80vh] text-center">
          <div className="bg-slate-800/30 backdrop-blur-xl border border-red-500/30 p-8 rounded-lg max-w-md shadow-lg">
            <h2 className="text-2xl font-bold text-red-400 mb-4">An Error Occurred</h2>
            <p className="text-slate-300 mb-6">{error}</p>
            <button
              onClick={() => {
                setError(null);
                setIsLoading(false);
              }}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    if (roadmap) {
      return (
        <>
          <div className="flex justify-end mb-4">
            <button
              onClick={handleStartNewJourney}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-2.5 px-6 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              🚀 Start New Journey
            </button>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="lg:max-h-[calc(100vh-10rem)] lg:overflow-y-auto lg:pr-4 -mr-4">
              <RoadmapDisplay roadmap={roadmap} isLoading={false} />
            </div>
            <div className="lg:h-[calc(100vh-10rem)]">
              <Chat chatSession={chatSession} />
            </div>
          </div>
        </>
      );
    }

    // Initial state: UserInputForm
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-120px)]">
        <UserInputForm onSubmit={handleFormSubmit} isLoading={isLoading} />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 to-slate-900">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;