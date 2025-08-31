import React from 'react';
import { Heart, Github, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#e6e6e6] mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-[#0a66c2] rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-lg">in</span>
              </div>
              <span className="text-xl font-semibold text-gray-900">PostCraft</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              AI-powered LinkedIn content generator for professionals who want to create engaging posts that drive meaningful connections.
            </p>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Product</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-[#0a66c2] transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-[#0a66c2] transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-[#0a66c2] transition-colors">API</a></li>
              <li><a href="#" className="hover:text-[#0a66c2] transition-colors">Integrations</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-[#0a66c2] transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-[#0a66c2] transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-[#0a66c2] transition-colors">LinkedIn Tips</a></li>
              <li><a href="#" className="hover:text-[#0a66c2] transition-colors">Content Strategy</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Company</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-[#0a66c2] transition-colors">About</a></li>
              <li><a href="#" className="hover:text-[#0a66c2] transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-[#0a66c2] transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-[#0a66c2] transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-[#e6e6e6] mt-8 pt-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>for LinkedIn creators</span>
          </div>

          {/* Social links */}
          <div className="flex items-center space-x-4">
            <a href="#" className="text-gray-600 hover:text-[#0a66c2] transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </div>

          <div className="text-sm text-gray-500">
            © 2025 PostCraft AI. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}