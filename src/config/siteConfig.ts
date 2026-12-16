/* ============================================================
   SITE CONFIGURATION — EDIT THIS FILE TO CHANGE CONTENT
   ============================================================
   Centralized site-wide settings:
   - Hero drone videos
   - Customer testimonial videos
   - Gallery images
   - Brand theme colors (reference — actual tokens in index.css)
   - Pricing display string
   ============================================================ */

// 1. ───── HERO DRONE VIDEOS ──────────────────────────────────
// Drop new .mp4 files into /public/videos/ and add the path here.
// They will autoplay (muted) and rotate as a background slideshow.
export const HERO_VIDEOS: string[] = [
  "/videos/drone1.mp4",
  // "/videos/drone2.mp4",
  // "/videos/drone3.mp4",
];

// Fallback used when a drone file is missing (existing site video).
export const HERO_VIDEO_FALLBACK = "/videos/site-video.mp4";

// 2. ───── CUSTOMER TESTIMONIAL VIDEOS ────────────────────────
// Drop testimonial videos into /public/videos/ and edit details here.
export interface TestimonialVideo {
  name: string;
  video: string;
  review: string;
  location?: string;
}

export const TESTIMONIAL_VIDEOS: TestimonialVideo[] = [
  { name: "Customer 1", video: "/videos/testimonial1.mp4", review: "Excellent investment experience", location: "Chennai" },
  { name: "Customer 2", video: "/videos/testimonial2.mp4", review: "Very satisfied with the process", location: "Bangalore" },
  { name: "Customer 3", video: "/videos/testimonial3.mp4", review: "Good location and great support", location: "Hyderabad" },
  { name: "Customer 4", video: "/videos/testimonial4.mp4", review: "Excellent service, highly recommended", location: "Chennai" },
];

// 3. ───── GALLERY IMAGES ─────────────────────────────────────
// Drop new images into /public/ (or src/assets/) and add paths here.
export interface GalleryImage {
  src: string;
  alt: string;
}

// Using public path so user can simply replace files in /public/gallery/
// without touching code. Existing assets remain via src/assets imports.
export const GALLERY_IMAGES: GalleryImage[] = [
  { src: "/gallery/image1.jpg", alt: "Project Site View 1" },
  { src: "/gallery/image2.jpg", alt: "Project Site View 2" },
  { src: "/gallery/image3.jpg", alt: "Project Site View 3" },
  { src: "/gallery/image4.jpg", alt: "Project Site View 4" },
];

// 4. ───── BRAND THEME (reference) ────────────────────────────
// To actually change colors, edit HSL tokens in src/index.css.
// This object is the single source of truth for components that need
// raw hex/rgb (e.g. inline SVG fills, charts, chrome theme color).
export const THEME = {
  primary: "#1A5D2C",   // Dark Green
  secondary: "#0F3D1F", // Deeper Green
  accent: "#D4A93A",    // Luxury Gold
  white: "#FFFFFF",
  dark: "#0F2417",
};

// 5. ───── PRICING ────────────────────────────────────────────
export const PRICE_DISPLAY = "₹2299/sqft";
export const PRICE_NUMERIC = 2299;
