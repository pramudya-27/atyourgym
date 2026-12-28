import type { ImageMetadata } from 'astro';

// Authentic assets retrieved directly from Stitch project projects/2459126133823706807
import heroAthlete from '../assets/stitch/hero_athlete.jpg';
import aboutInterior from '../assets/stitch/about_interior.jpg';
import facilityStrength from '../assets/stitch/facility_strength.jpg';
import facilityCardio from '../assets/stitch/facility_cardio.jpg';
import facilityFunctional from '../assets/stitch/facility_functional.jpg';
import facilityClasses from '../assets/stitch/facility_classes.jpg';
import experienceWide from '../assets/stitch/experience_wide.jpg';
import isometricIllustration from '../assets/stitch/isometric_fitness_illustration.png';
import blogFeatured from '../assets/stitch/blog_featured.jpg';
import blogNutrition from '../assets/stitch/blog_nutrition.jpg';
import locationBranch from '../assets/stitch/location_branch.jpg';

export const MEDIA = {
  heroAthlete,
  aboutInterior,
  facilityStrength,
  facilityCardio,
  facilityFunctional,
  facilityClasses,
  experienceWide,
  isometricIllustration,
  blogFeatured,
  blogNutrition,
  locationBranch,
} satisfies Record<string, ImageMetadata>;

export type MediaKey = keyof typeof MEDIA;
