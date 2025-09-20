'use client';

import { useState } from 'react';
import { CreatePostInputProps } from '../lib/types';
import { Send, Image } from 'lucide-react';

export function CreatePostInput({ 
  onPost, 
  placeholder = "Share your nohejbal thoughts..." 
}: CreatePostInputProps) {
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onPost(content.trim(), imageUrl || undefined);
      setContent('');
      setImageUrl('');
      setIsExpanded(false);
    }
  };

  return (
    <div className="card">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex space-x-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-white font-semibold text-sm">You</span>
          </div>
          <div className="flex-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onFocus={() => setIsExpanded(true)}
              placeholder={placeholder}
              className="w-full bg-transparent text-text-primary placeholder-text-secondary resize-none focus:outline-none"
              rows={isExpanded ? 3 : 1}
            />
          </div>
        </div>

        {isExpanded && (
          <div className="animate-slide-up">
            <div className="flex items-center space-x-2 mb-3">
              <Image className="w-4 h-4 text-text-secondary" />
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Add image URL (optional)"
                className="flex-1 input text-sm"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="text-xs text-text-secondary">
                {content.length}/280 characters
              </div>
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    setContent('');
                    setImageUrl('');
                    setIsExpanded(false);
                  }}
                  className="btn-secondary text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!content.trim() || content.length > 280}
                  className="btn-primary text-sm flex items-center space-x-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-3 h-3" />
                  <span>Post</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
