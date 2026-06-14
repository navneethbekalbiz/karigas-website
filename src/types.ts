/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  year: string;
  scope: string;
  areaSqFt: number;
  featured: boolean;
  image: string;
  secondaryImage?: string;
  concept: string;
  details: string[];
}

export interface Service {
  id: string;
  title: string;
  number: string;
  description: string;
  fullDetails: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  designation: string;
  location: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface AestheticPreset {
  id: string;
  name: string;
  tagline: string;
  description: string;
  primaryMaterial: string;
  accentMaterial: string;
  lightingVibe: string;
  heroImage: string;
  colorPalette: string[];
}

export interface EstimateSection {
  id: string;
  name: string;
  description: string;
  options: {
    id: string;
    label: string;
    pricePerSqFt: number;
    details: string;
    premiumMaterial: string;
  }[];
}
