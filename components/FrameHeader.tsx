'use client';

import { User, Menu } from 'lucide-react';

export function FrameHeader() {
  return (
    <header className="bg-surface border-b border-gray-700 sticky top-0 z-50">
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-sm">RU</span>
          </div>
          <div>
            <h1 className="font-bold text-lg text-gradient">RallyUp</h1>
            <p className="text-xs text-text-secondary">Nohejbal Hub</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium hidden sm:block">
              Guest User
            </span>
          </div>
          <button className="p-2 hover:bg-gray-700 rounded-md transition-colors duration-200">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
