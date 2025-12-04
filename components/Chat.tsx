import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage, ChatSession } from '../types';
import { BotIcon } from './icons/BotIcon';
import { UserIcon } from './icons/UserIcon';
import { SendIcon } from './icons/SendIcon';

// A simple component to render markdown-like text
const FormattedText: React.FC<{ text: string }> = ({ text }) => {
  const processText = (txt: string) => {
    // Process lists first
    let html = txt.replace(/^\s*\*\s(.*)/gm, '<li class="list-disc list-inside ml-2">$1</li>');
    html = html.replace(/<\/li>\n/g, '</li>'); // Clean up newlines after list items
    // Process bold text
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-white">$1</strong>');
    // Finally, replace newlines with <br> for non-list items
    html = html.replace(/\n(?!<li)/g, '<br />');
    return html;
  };

  return <div className="text-white leading-relaxed" dangerouslySetInnerHTML={{ __html: processText(text) }} />;
};

const Message: React.FC<{ message: ChatMessage }> = ({ message }) => {
  const isBot = message.sender === 'bot';
  return (
    <div className={`flex items-start gap-3 my-4 ${isBot ? '' : 'flex-row-reverse'}`}>
      <div className={`flex-shrink-0 p-2 rounded-full ${isBot ? 'bg-cyan-500' : 'bg-slate-600'}`}>
        {isBot ? <BotIcon className="w-6 h-6 text-white" /> : <UserIcon className="w-6 h-6 text-white" />}
      </div>
      <div className={`p-4 rounded-xl max-w-sm md:max-w-md shadow-md ${isBot ? 'bg-slate-700 rounded-tl-none' : 'bg-gradient-to-br from-cyan-600 to-blue-600 rounded-tr-none'}`}>
        {message.isLoading ? (
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-white rounded-full animate-pulse [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
        ) : (
          <FormattedText text={message.text} />
        )}
      </div>
    </div>
  );
};

// Fix: Define ChatProps interface for the component's props.
interface ChatProps {
  chatSession: ChatSession | null;
}

export const Chat: React.FC<ChatProps> = ({ chatSession }) => {
  const initialMessage: ChatMessage = { sender: 'bot', text: "Hello! I'm your LearnMate coach. Ask me anything about your new roadmap." };
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [input, setInput] = useState('');
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const handleReset = () => {
    setMessages([initialMessage]);
    setInput('');
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !chatSession) return;

    const userMessage: ChatMessage = { sender: 'user', text: input };
    const botLoadingMessage: ChatMessage = { sender: 'bot', text: '', isLoading: true };

    setMessages(prev => [...prev, userMessage, botLoadingMessage]);
    const userInput = input;
    setInput('');

    try {
      // Send message using the correct Google Generative AI API
      const result = await chatSession.sendMessage(userInput);
      const response = await result.response;
      const botResponse: ChatMessage = { sender: 'bot', text: response.text() };
      setMessages(prev => [...prev.slice(0, -1), botResponse]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: ChatMessage = { sender: 'bot', text: "Sorry, I encountered an error. Please try again." };
      setMessages(prev => [...prev.slice(0, -1), errorMessage]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-800/30 backdrop-blur-xl border border-slate-700/50 rounded-xl overflow-hidden shadow-2xl">
      <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white text-center flex-1">Chat with LearnMate</h2>
        <button
          onClick={handleReset}
          className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500"
          title="Reset chat"
        >
          Reset
        </button>
      </div>
      <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto">
        {messages.map((msg, index) => (
          <Message key={index} message={msg} />
        ))}
      </div>
      <div className="p-4 border-t border-slate-700/50 bg-slate-800/30">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a follow-up question..."
            className="flex-1 bg-slate-700/50 border border-slate-600 rounded-full py-2.5 px-5 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-shadow"
            disabled={!chatSession}
          />
          <button
            type="submit"
            disabled={!input.trim() || !chatSession}
            className="bg-cyan-600 text-white rounded-full p-3 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed"
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};