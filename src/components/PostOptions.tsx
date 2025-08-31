import React from 'react';
import { PostCard } from './PostCard';
import { Loader2, Sparkles } from 'lucide-react';
import type { PostOption } from '../types/post';

interface PostOptionsProps {
  posts: PostOption[];
  isGenerating: boolean;
}

export function PostOptions({ posts, isGenerating }: PostOptionsProps) {
  if (isGenerating) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-[#e6e6e6] p-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="relative">
            <Loader2 className="w-8 h-8 text-[#0a66c2] animate-spin" />
            <Sparkles className="w-4 h-4 text-yellow-500 absolute -top-1 -right-1" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Generating your posts</h3>
          <p className="text-gray-600 text-center text-sm max-w-md">
            Creating three unique LinkedIn posts with engaging content and strategic hashtags...
          </p>
        </div>
      </div>
    );
  }

  if (posts.length === 0) {
    return null;
  }

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-sm border border-[#e6e6e6] p-6">
        <div className="text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Your generated posts</h3>
          <p className="text-gray-600 text-sm">Choose the one that resonates with your audience</p>
        </div>
      </div>
      
      <div className="space-y-6">
        {posts.map((post, index) => (
          <PostCard 
            key={index} 
            post={post} 
            index={index + 1}
          />
        ))}
      </div>
    </div>
  );
}