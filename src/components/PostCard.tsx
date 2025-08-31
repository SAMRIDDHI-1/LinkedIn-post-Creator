import React, { useState } from 'react';
import { Copy, Check, MoreHorizontal, ThumbsUp, MessageCircle, Repeat2, Send, Bookmark } from 'lucide-react';
import type { PostOption } from '../types/post';

interface PostCardProps {
  post: PostOption;
  index: number;
}

export function PostCard({ post, index }: PostCardProps) {
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleCopy = async () => {
    const fullPost = `${post.content}\n\n${post.hashtags.map(tag => `#${tag}`).join(' ')}`;
    await navigator.clipboard.writeText(fullPost);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const characterCount = post.content.length + post.hashtags.join(' #').length + post.hashtags.length;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-[#e6e6e6] overflow-hidden hover:shadow-md transition-all duration-200">
      {/* LinkedIn post header */}
      <div className="p-4 border-b border-[#e6e6e6]">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-gray-600 font-medium">AI</span>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">PostCraft AI</h4>
              <p className="text-sm text-gray-600">Option {index} • Generated content</p>
            </div>
          </div>
          <button className="text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Post content */}
      <div className="p-4">
        <div className="text-gray-900 whitespace-pre-line leading-relaxed text-sm mb-4">
          {post.content}
        </div>
        
        {/* Hashtags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {post.hashtags.map((hashtag, idx) => (
            <span
              key={idx}
              className="text-[#0a66c2] hover:underline cursor-pointer text-sm"
            >
              #{hashtag}
            </span>
          ))}
        </div>
        
        {/* Character count */}
        <div className="text-xs text-gray-500 mb-4">
          {characterCount} characters
        </div>
      </div>

      {/* LinkedIn-style engagement bar */}
      <div className="px-4 py-2 border-t border-[#e6e6e6] bg-gray-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <button className="flex items-center space-x-2 text-gray-600 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors">
              <ThumbsUp className="w-4 h-4" />
              <span className="text-sm font-medium">Like</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Comment</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors">
              <Repeat2 className="w-4 h-4" />
              <span className="text-sm font-medium">Repost</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors">
              <Send className="w-4 h-4" />
              <span className="text-sm font-medium">Send</span>
            </button>
          </div>
        </div>
      </div>

      {/* Copy button */}
      <div className="p-4 border-t border-[#e6e6e6] bg-white">
        <button
          onClick={handleCopy}
          className={`w-full flex items-center justify-center space-x-2 py-2 px-4 rounded-full font-medium text-sm transition-all duration-200 ${
            copied
              ? 'bg-green-600 text-white'
              : 'bg-[#0a66c2] text-white hover:bg-[#004182]'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copy Post</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}