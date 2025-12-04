import React from 'react';
import type { Roadmap, RoadmapStep, Resource } from '../types';
import { VideoIcon } from './icons/VideoIcon';
import { ArticleIcon } from './icons/ArticleIcon';
import { BookIcon } from './icons/BookIcon';
import { CourseIcon } from './icons/CourseIcon';
import { CodeIcon } from './icons/CodeIcon';
import { LinkIcon } from './icons/LinkIcon';

// Simple Markdown-like renderer for descriptions
const FormattedDescription: React.FC<{ text: string }> = ({ text }) => {
  const html = text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-slate-100">$1</strong>')
    .replace(/\*\s(.*?)(?=\n\*|$)/g, '<li class="list-disc list-inside ml-2">$1</li>')
    .replace(/<\/li>\n/g, '</li>') // Clean up newlines after list items
    .replace(/\n/g, '<br />');

  return <div className="text-slate-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: html.replace(/<br \/>(\s*<li)/g, '$1') }} />;
};


const ResourceCard: React.FC<{ resource: Resource }> = ({ resource }) => {
  const getIcon = (type: Resource['type']) => {
    const iconClass = "w-5 h-5 text-cyan-400";
    switch (type) {
      case 'video': return <VideoIcon className={iconClass} />;
      case 'article': return <ArticleIcon className={iconClass} />;
      case 'book': return <BookIcon className={iconClass} />;
      case 'course': return <CourseIcon className={iconClass} />;
      case 'documentation': return <CodeIcon className={iconClass} />;
      default: return <LinkIcon className={iconClass} />;
    }
  };

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center space-x-3 bg-slate-700/40 hover:bg-slate-700/80 p-2 rounded-md transition-all duration-200 group border border-transparent hover:border-cyan-500/30 hover:scale-[1.03] transform"
    >
      <div className="flex-shrink-0">{getIcon(resource.type)}</div>
      <span className="truncate text-slate-300 group-hover:text-cyan-300 transition-colors text-sm">{resource.name}</span>
    </a>
  );
};

const RoadmapStepCard: React.FC<{ step: RoadmapStep }> = ({ step }) => (
    <div className="relative pl-10">
        {/* Timeline line */}
        <div className="absolute left-[18px] top-5 h-full w-0.5 bg-slate-700"></div>
        {/* Timeline circle */}
        <div className="absolute left-0 top-5 transform -translate-x-1/2 flex items-center justify-center w-9 h-9 bg-slate-800 rounded-full">
             <div className="w-5 h-5 bg-cyan-500 rounded-full border-4 border-slate-800 ring-2 ring-cyan-500 shadow-[0_0_15px_rgba(56,189,248,0.5)]"></div>
        </div>
        <div className="mb-12">
            <div className="bg-slate-800/30 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6 shadow-2xl">
                <p className="text-sm font-semibold text-cyan-400 mb-1">STEP {step.step}</p>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 mb-4">Estimated: {step.estimated_hours} hours</p>
                <div className="mb-6">
                   <FormattedDescription text={step.description} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {step.resources.map((resource, index) => (
                    <ResourceCard key={index} resource={resource} />
                    ))}
                </div>
            </div>
        </div>
    </div>
);


const RoadmapSkeleton: React.FC = () => (
    <div className="animate-pulse">
        <div className="h-8 bg-slate-700 rounded w-3/4 mb-4"></div>
        <div className="h-6 bg-slate-700 rounded w-1/4 mb-10"></div>
        {[...Array(3)].map((_, i) => (
             <div key={i} className="relative pl-10 mb-12">
                <div className="absolute left-[18px] top-5 h-full w-0.5 bg-slate-700"></div>
                <div className="absolute left-0 top-5 transform -translate-x-1/2 w-9 h-9 bg-slate-800 rounded-full"></div>
                <div className="h-40 bg-slate-800/80 border border-slate-700 rounded-xl"></div>
            </div>
        ))}
    </div>
);


export const RoadmapDisplay: React.FC<{ roadmap: Roadmap | null; isLoading: boolean }> = ({ roadmap, isLoading }) => {
  if (isLoading) {
    return <RoadmapSkeleton />;
  }

  if (!roadmap) {
    return null;
  }

  return (
    <div>
      <div className="mb-10">
        <h2 className="text-4xl font-extrabold text-white mb-2">{roadmap.title}</h2>
        <p className="text-slate-400 text-lg">Total Estimated Time: {roadmap.total_estimated_hours} hours</p>
      </div>
      <div>
        {roadmap.steps.map((step) => (
          <RoadmapStepCard key={step.step} step={step} />
        ))}
      </div>
    </div>
  );
};