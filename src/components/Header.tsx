import React from 'react';
import { Edit3, Home, Users, MessageSquare, Bell, User } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-[#e6e6e6] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-[52px]">
          {/* LinkedIn Logo */}
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-[#0a66c2] rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-lg">in</span>
              </div>
              <span className="text-xl font-semibold text-gray-900">PostCraft</span>
            </div>
            
            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="flex flex-col items-center text-gray-600 hover:text-gray-900 transition-colors group">
                <Home className="w-6 h-6 mb-1" />
                <span className="text-xs">Home</span>
              </a>
              <a href="#" className="flex flex-col items-center text-[#0a66c2] transition-colors group">
                <Edit3 className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">Create</span>
                <div className="w-full h-0.5 bg-[#0a66c2] mt-1"></div>
              </a>
              <a href="#" className="flex flex-col items-center text-gray-600 hover:text-gray-900 transition-colors group">
                <Users className="w-6 h-6 mb-1" />
                <span className="text-xs">Network</span>
              </a>
              <a href="#" className="flex flex-col items-center text-gray-600 hover:text-gray-900 transition-colors group">
                <MessageSquare className="w-6 h-6 mb-1" />
                <span className="text-xs">Messaging</span>
              </a>
            </nav>
          </div>
          
          {/* Right side */}
          <div className="flex items-center space-x-4">
            <Bell className="w-6 h-6 text-gray-600 hover:text-gray-900 cursor-pointer transition-colors" />
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-400 transition-colors">
              <User className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}