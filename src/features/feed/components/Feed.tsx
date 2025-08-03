'use client';

import { useState } from 'react';
import { Post } from '@/shared/types';
import PostCard from './PostCard';
import CreatePost from './CreatePost';

const mockPosts: Post[] = [
  {
    id: '1',
    user: {
      id: '1',
      username: 'johndoe',
      displayName: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      verified: true
    },
    content: 'Just shipped a new feature! Really excited about how this turned out. The team did an amazing job collaborating on this one. 🚀',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    likes: 42,
    comments: 8,
    shares: 3,
    isLiked: false,
    images: ['https://images.unsplash.com/photo-1518773553398-650c184e0bb3?w=600&h=400&fit=crop']
  },
  {
    id: '2',
    user: {
      id: '2',
      username: 'sarahsmith',
      displayName: 'Sarah Smith',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&crop=face'
    },
    content: 'Beautiful sunset from my hike today. Nature never fails to amaze me! 🌅\n\nThere\'s something so peaceful about being up in the mountains, away from all the noise of the city.',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    likes: 128,
    comments: 23,
    shares: 15,
    isLiked: true,
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop'
    ]
  },
  {
    id: '3',
    user: {
      id: '3',
      username: 'techguru',
      displayName: 'Alex Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      verified: true
    },
    content: 'Hot take: TypeScript is not just about type safety. It\'s about developer experience, better tooling, and making your code more maintainable.\n\nWhat do you think?',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    likes: 89,
    comments: 34,
    shares: 12,
    isLiked: false
  },
  {
    id: '4',
    user: {
      id: '4',
      username: 'designlover',
      displayName: 'Emma Wilson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    },
    content: 'Working on a new design system for our product. The challenge is balancing consistency with flexibility. Here\'s a sneak peek of the color palette we\'re exploring.',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    likes: 76,
    comments: 12,
    shares: 8,
    isLiked: true,
    images: ['https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&h=400&fit=crop']
  }
];

interface FeedProps {
  className?: string;
}

export default function Feed({ className = '' }: FeedProps) {
  const [posts, setPosts] = useState<Post[]>(mockPosts);

  const handleLike = (postId: string) => {
    setPosts(prevPosts =>
      prevPosts.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1
          };
        }
        return post;
      })
    );
  };

  const handleComment = (postId: string) => {
    console.log('Comment on post:', postId);
  };

  const handleShare = (postId: string) => {
    console.log('Share post:', postId);
  };

  const handleCreatePost = (content: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      user: {
        id: 'current-user',
        username: 'you',
        displayName: 'You',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face'
      },
      content,
      timestamp: new Date(),
      likes: 0,
      comments: 0,
      shares: 0,
      isLiked: false
    };

    setPosts(prevPosts => [newPost, ...prevPosts]);
  };

  return (
    <div className={`max-w-2xl mx-auto ${className}`}>
      <CreatePost
        userAvatar="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face"
        onSubmit={handleCreatePost}
      />
      
      <div className="space-y-0">
        {posts.map(post => (
          <PostCard
            key={post.id}
            post={post}
            onLike={handleLike}
            onComment={handleComment}
            onShare={handleShare}
          />
        ))}
      </div>
    </div>
  );
}