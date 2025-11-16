
export type VoteType = 'up' | 'down' | null;

export interface Post {
  id: number;
  title: string;
  subTeam: string;
  author: string;
  timeAgo: string;
  score: number;
  commentCount: number;
  userVoted: VoteType;
  thumbnailUrl: string | null;
}
