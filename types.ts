
export interface Member {
  id: string;
  name: string;
  profession: string;
  fatherId?: string;
  motherId?: string;
  fatherName?: string;
  motherName?: string;
  bio: string;
  gender: 'male' | 'female' | 'other';
  birthYear?: string;
  imageUrl?: string;
  contact?: string;
}

export interface Moment {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  timestamp: number;
  likes: number;
  imageUrl?: string;
}

export type ViewMode = 'home' | 'members' | 'tree' | 'feed';
