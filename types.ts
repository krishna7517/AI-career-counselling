
import { ChatSession as GoogleChatSession } from "@google/generative-ai";

export interface UserProfile {
  interests: string;
  skillLevel: string;
  goals: string;
}

export interface Resource {
  name: string;
  url: string;
  type: 'video' | 'article' | 'book' | 'course' | 'documentation' | 'other';
}

export interface RoadmapStep {
  step: number;
  title: string;
  description: string;
  estimated_hours: number;
  resources: Resource[];
}

export interface Roadmap {
  title: string;
  total_estimated_hours: number;
  steps: RoadmapStep[];
}

export interface ChatMessage {
  sender: 'user' | 'bot' | 'system';
  text: string;
  isLoading?: boolean;
}

export type ChatSession = GoogleChatSession;
