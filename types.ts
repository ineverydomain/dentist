export interface Service {
  id: number;
  title: string;
  tagline: string;
  image: string;
}

export interface Technology {
  id: number;
  title: string;
  description: string;
  image: string; // Placeholder for video/image
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
}

export interface ExperienceStep {
  id: string;
  title: string;
  description: string;
  color: string;
  image: string;
}
