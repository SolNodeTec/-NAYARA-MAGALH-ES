export interface Treatment {
  id: string;
  title: string;
  category: 'facial' | 'corporal' | 'capilar';
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  recommendedFor: string[];
  duration?: string;
  iconName: string;
}

export interface Specialty {
  id: string;
  title: string;
  category: 'facial' | 'corporal' | 'capilar';
  summary: string;
  description: string;
  highlights: string[];
  imageUrl: string;
}

export interface Pillar {
  number: string;
  title: string;
  description: string;
}

export interface Differential {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description?: string;
}

export interface MentorshipPillar {
  title: string;
  description: string;
  targetAudience: string;
}
