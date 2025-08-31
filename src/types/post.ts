export type Tone = 'professional' | 'casual' | 'inspirational' | 'educational';

export interface PostOption {
  content: string;
  hashtags: string[];
}

export interface GeneratedPosts {
  postOptions: PostOption[];
}