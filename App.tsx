
import React, { useState } from 'react';
import { PostCard } from './components/PostCard';
import { type Post, type VoteType } from './types';

const initialPosts: Post[] = [
  {
    id: 1,
    title: "Project Phoenix: Final submission deadline extended (PDF attached)",
    subTeam: "Announcements",
    author: "Admin_Nexus",
    timeAgo: "2 hours ago",
    score: 420,
    commentCount: 88,
    userVoted: 'up',
    thumbnailUrl: 'https://picsum.photos/seed/post1/600/400',
  },
  {
    id: 2,
    title: "Seeking team members! Experience with CNNs and transformers is a plus.",
    subTeam: "Team-Building",
    author: "Kim_Data_Pro",
    timeAgo: "5 hours ago",
    score: 15,
    commentCount: 5,
    userVoted: null,
    thumbnailUrl: null,
  },
  {
    id: 3,
    title: "Visualization of our latest model's performance metrics.",
    subTeam: "Results",
    author: "DataVizWizard",
    timeAgo: "1 day ago",
    score: 152,
    commentCount: 23,
    userVoted: null,
    thumbnailUrl: 'https://picsum.photos/seed/post3/600/400',
  },
  {
    id: 4,
    title: "A quick question about data preprocessing techniques.",
    subTeam: "Q&A",
    author: "CuriousCoder",
    timeAgo: "2 days ago",
    score: 8,
    commentCount: 12,
    userVoted: 'down',
    thumbnailUrl: null,
  },
];


const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const handleVote = (postId: number, voteDirection: 'up' | 'down') => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        let scoreChange = 0;
        let newUserVoted: VoteType = null;

        if (voteDirection === 'up') {
          if (post.userVoted === 'up') { // un-upvote
            scoreChange = -1;
            newUserVoted = null;
          } else if (post.userVoted === 'down') { // change from downvote to upvote
            scoreChange = 2;
            newUserVoted = 'up';
          } else { // new upvote
            scoreChange = 1;
            newUserVoted = 'up';
          }
        } else { // voteDirection is 'down'
          if (post.userVoted === 'down') { // un-downvote
            scoreChange = 1;
            newUserVoted = null;
          } else if (post.userVoted === 'up') { // change from upvote to downvote
            scoreChange = -2;
            newUserVoted = 'down';
          } else { // new downvote
            scoreChange = -1;
            newUserVoted = 'down';
          }
        }
        return { ...post, score: post.score + scoreChange, userVoted: newUserVoted };
      }
      return post;
    }));
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen font-sans">
      <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reddit-Style Feed</h1>
        </div>
      </header>
      <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {posts.map(post => (
            <PostCard key={post.id} post={post} onVote={handleVote} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;
