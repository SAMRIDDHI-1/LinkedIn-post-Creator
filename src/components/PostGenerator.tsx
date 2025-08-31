import React, { useState } from 'react';
import { TopicInput } from './TopicInput';
import { PostOptions } from './PostOptions';
import { generatePosts } from '../utils/postGenerator';
import type { PostOption, Tone } from '../types/post';

export function PostGenerator() {
  const [posts, setPosts] = useState<PostOption[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (topic: string, tone: Tone) => {
    setIsGenerating(true);
    
    // Simulate API delay for better UX
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const generatedPosts = generatePosts(topic, tone);
    setPosts(generatedPosts);
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6">
      {/* LinkedIn-style feed header */}
      <div className="bg-white rounded-lg shadow-sm border border-[#e6e6e6] p-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Create engaging LinkedIn content
          </h2>
          <p className="text-gray-600 text-sm max-w-2xl mx-auto">
            Generate professional posts with AI assistance. Get three unique variations with strategic hashtags for maximum engagement.
          </p>
        </div>
      </div>

      <TopicInput 
        onGenerate={handleGenerate} 
        isGenerating={isGenerating} 
      />

      {(isGenerating || posts.length > 0) && (
        <PostOptions 
          posts={posts} 
          isGenerating={isGenerating} 
        />
      )}
    </div>
  );
}