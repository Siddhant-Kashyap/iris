'use client';

import { useState } from 'react';
import Avatar from '@/shared/components/Avatar';
import Button from '@/shared/components/Button';

interface CreatePostProps {
  userAvatar: string;
  onSubmit?: (content: string) => void;
}

export default function CreatePost({ userAvatar, onSubmit }: CreatePostProps) {
  const [content, setContent] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = () => {
    if (content.trim() && onSubmit) {
      onSubmit(content.trim());
      setContent('');
      setIsExpanded(false);
    }
  };

  const handleFocus = () => {
    setIsExpanded(true);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
      <div className="flex space-x-4">
        <Avatar src={userAvatar} alt="Your avatar" size="md" />
        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={handleFocus}
            placeholder="What's happening?"
            className={`
              w-full resize-none border-none outline-none bg-transparent
              text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
              text-xl font-light
              ${isExpanded ? 'min-h-[120px]' : 'min-h-[60px]'}
            `}
            maxLength={280}
          />
          
          {isExpanded && (
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button className="p-2 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </button>
                <button className="p-2 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m0 0a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h8zM7 10h10M7 14h10" />
                  </svg>
                </button>
                <button className="p-2 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8a2 2 0 002-2V6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className={`text-sm ${content.length > 260 ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}`}>
                  {280 - content.length}
                </span>
                <Button
                  onClick={handleSubmit}
                  disabled={!content.trim() || content.length > 280}
                  size="sm"
                  className="px-6"
                >
                  Post
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}