import React, { useState } from 'react';
import { Image, Video, Calendar, MoreHorizontal, Smile } from 'lucide-react';
import type { Tone } from '../types/post';

interface TopicInputProps {
  onGenerate: (topic: string, tone: Tone) => void;
  isGenerating: boolean;
}

export function TopicInput({ onGenerate, isGenerating }: TopicInputProps) {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState<Tone>('professional');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onGenerate(topic.trim(), tone);
    }
  };

  const toneOptions: { value: Tone; label: string; description: string }[] = [
    { value: 'professional', label: 'Professional', description: 'Formal, authoritative tone' },
    { value: 'casual', label: 'Casual', description: 'Friendly, conversational tone' },
    { value: 'inspirational', label: 'Inspirational', description: 'Motivational, uplifting tone' },
    { value: 'educational', label: 'Educational', description: 'Teaching, informative tone' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-[#e6e6e6] mb-6">
      {/* LinkedIn-style post composer header */}
      <div className="p-4 border-b border-[#e6e6e6]">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-gray-600 font-medium text-lg">You</span>
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-900 font-medium">Create a post with AI</p>
            <p className="text-xs text-gray-600">Generate engaging LinkedIn content</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        <div className="space-y-3">
          <textarea
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="What do you want to talk about?"
            className="w-full p-3 border border-[#e6e6e6] rounded-lg focus:border-[#0a66c2] focus:ring-2 focus:ring-[#0a66c2]/20 transition-all duration-200 resize-none text-gray-900 placeholder-gray-500"
            rows={4}
            required
          />
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-900">
            Select tone
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {toneOptions.map((option) => (
              <label
                key={option.value}
                className={`relative flex flex-col p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                  tone === option.value
                    ? 'border-[#0a66c2] bg-[#0a66c2]/5'
                    : 'border-[#e6e6e6] bg-white hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="tone"
                  value={option.value}
                  checked={tone === option.value}
                  onChange={(e) => setTone(e.target.value as Tone)}
                  className="sr-only"
                />
                <span className="font-medium text-gray-900 text-sm">{option.label}</span>
                <span className="text-xs text-gray-600 mt-1">{option.description}</span>
              </label>
            ))}
          </div>
        </div>

        {/* LinkedIn-style action bar */}
        <div className="flex items-center justify-between pt-3 border-t border-[#e6e6e6]">
          <div className="flex items-center space-x-4">
            <button type="button" className="flex items-center space-x-2 text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors">
              <Image className="w-5 h-5" />
              <span className="text-sm font-medium">Photo</span>
            </button>
            <button type="button" className="flex items-center space-x-2 text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors">
              <Video className="w-5 h-5" />
              <span className="text-sm font-medium">Video</span>
            </button>
            <button type="button" className="flex items-center space-x-2 text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors">
              <Calendar className="w-5 h-5" />
              <span className="text-sm font-medium">Event</span>
            </button>
            <button type="button" className="text-gray-600 hover:bg-gray-100 p-2 rounded-lg transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          
          <button
            type="submit"
            disabled={!topic.trim() || isGenerating}
            className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-200 ${
              !topic.trim() || isGenerating
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-[#0a66c2] text-white hover:bg-[#004182] shadow-sm'
            }`}
          >
            {isGenerating ? 'Generating...' : 'Generate Posts'}
          </button>
        </div>
      </form>
    </div>
  );
}