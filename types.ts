export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}

export interface ItineraryRequest {
  days: number;
  travelers: number;
  budget: 'Budget' | 'Moderate' | 'Luxury';
  interests: string[];
}

export interface Destination {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  tag: string;
}

export enum ViewState {
  HOME = 'HOME',
  PLANNER = 'PLANNER',
  GUIDE = 'GUIDE',
}
