import React, { useState } from 'react';
import type { UserProfile } from '../types';
import { LogoIcon } from './icons/LogoIcon';

interface UserInputFormProps {
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
}

export const UserInputForm: React.FC<UserInputFormProps> = ({ onSubmit, isLoading }) => {
  const [interests, setInterests] = useState('');
  const [skillLevel, setSkillLevel] = useState('Beginner');
  const [goals, setGoals] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (interests.trim() && goals.trim()) {
      onSubmit({ interests, skillLevel, goals });
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto p-8 bg-slate-800/30 backdrop-blur-xl border border-slate-700/50 rounded-xl shadow-2xl space-y-6">
      <div className="text-center space-y-4">
        <LogoIcon className="w-12 h-12 text-cyan-400 mx-auto" />
        <h1 className="text-3xl font-bold text-white">Welcome to <span className="text-cyan-400">LearnMate</span></h1>
        <p className="text-slate-400">Tell us about yourself, and we'll craft your personalized learning path.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="interests" className="block text-sm font-medium text-slate-300 mb-2">
            What are your interests?
          </label>
          <input
            id="interests"
            type="text"
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            placeholder="e.g., Frontend Development, Cybersecurity"
            className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2.5 px-4 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-shadow"
            required
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="skillLevel" className="block text-sm font-medium text-slate-300 mb-2">
            What is your current skill level?
          </label>
          <select
            id="skillLevel"
            value={skillLevel}
            onChange={(e) => setSkillLevel(e.target.value)}
            className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2.5 px-4 text-white focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-shadow"
            required
            disabled={isLoading}
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
            <option>Expert</option>
          </select>
        </div>
        <div>
          <label htmlFor="goals" className="block text-sm font-medium text-slate-300 mb-2">
            What are your long-term goals?
          </label>
          <textarea
            id="goals"
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
            placeholder="e.g., Get a job as a full-stack developer, build my own startup"
            rows={3}
            className="w-full bg-slate-700/50 border border-slate-600 rounded-md py-2.5 px-4 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-shadow"
            required
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !interests.trim() || !goals.trim()}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-3 px-4 rounded-md hover:from-cyan-600 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 transition-all duration-300 disabled:from-slate-600 disabled:to-slate-700 disabled:cursor-not-allowed flex items-center justify-center shadow-lg hover:shadow-cyan-500/40"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Crafting Your Journey...
            </>
          ) : (
            'Generate My Roadmap'
          )}
        </button>
      </form>
    </div>
  );
};