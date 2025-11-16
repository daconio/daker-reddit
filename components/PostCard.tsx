
import React from 'react';
import { type Post } from '../types';
import { ArrowUpIcon, ArrowDownIcon, CommentIcon } from './icons';

interface PostCardProps {
  post: Post;
  onVote: (postId: number, voteDirection: 'up' | 'down') => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onVote }) => {
  const upvoteColor = post.userVoted === 'up' ? 'text-orange-500' : 'text-gray-400 hover:text-orange-500';
  const downvoteColor = post.userVoted === 'down' ? 'text-blue-500' : 'text-gray-400 hover:text-blue-500';

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 flex">
      {/* A. Upvote/Downvote & Score Area */}
      <div className="flex flex-col items-center p-2 sm:p-3 bg-gray-50 dark:bg-gray-700/50 rounded-l-lg">
        <button
          onClick={() => onVote(post.id, 'up')}
          className={`p-1 rounded-md transition-colors ${upvoteColor}`}
          aria-label="Upvote post"
        >
          <ArrowUpIcon className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <span className="text-sm sm:text-base font-bold text-gray-800 dark:text-gray-200 py-1">
          {post.score}
        </span>
        <button
          onClick={() => onVote(post.id, 'down')}
          className={`p-1 rounded-md transition-colors ${downvoteColor}`}
          aria-label="Downvote post"
        >
          <ArrowDownIcon className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* B. Content & Metadata Area */}
      <div className="flex-1 p-3 sm:p-4">
        {/* SubTeam & Author Info */}
        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mb-2">
          <span className="font-bold text-gray-800 dark:text-gray-200 mr-2 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded-full">
            t/{post.subTeam}
          </span>
          <span>Posted by u/{post.author}</span>
          <span className="mx-1">·</span>
          <span>{post.timeAgo}</span>
        </div>

        {/* Post Title */}
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 cursor-pointer hover:underline">
          {post.title}
        </h2>

        {/* Thumbnail Image */}
        {post.thumbnailUrl && (
          <div className="my-3 max-h-96 overflow-hidden rounded-md flex justify-center bg-gray-200 dark:bg-gray-700">
            <img
              src={post.thumbnailUrl}
              alt="Post thumbnail"
              className="object-contain max-h-96"
            />
          </div>
        )}

        {/* Comments */}
        <div className="flex items-center mt-3 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-md -ml-2 w-fit transition-colors">
          <CommentIcon className="w-5 h-5 mr-2" />
          <span>{post.commentCount} comments</span>
        </div>
      </div>
    </div>
  );
};
