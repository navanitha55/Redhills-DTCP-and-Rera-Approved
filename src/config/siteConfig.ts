/* ============================================================
   PLOTZA - SITE CONFIGURATION
   ============================================================ */

// 1. HERO SITE VIDEOS

export const HERO_VIDEOS: string[] = [
  "/videos/promo-video.mp4",
  "/videos/site-video.mp4",
];

export const HERO_VIDEO_FALLBACK = "/videos/site-video.mp4";


// 2. CUSTOMER TESTIMONIAL VIDEOS

export interface TestimonialVideo {
  name: string;
  video: string;
  review: string;
  location?: string;
}

export const TESTIMONIAL_VIDEOS: TestimonialVideo[] = [
  {
    name: "Customer 1",
    video: "/videos/testimonial1.mp4",
    review: "",
    location: "",
  },
  {
    name: "Customer 2",
    video: "/videos/testimonial2.mp4",
    review: "",
    location: "",
  },
  {
    name: "Customer 3",
    video: "/videos/testimonial3.mp4",
    review: "",
    location: "",
  },
  {
    name: "Customer 4",
    video: "/videos/testimonial4.mp4",
    review: "",
    location: "",
  },
];


// 3. GALLERY IMAGES

export interface GalleryImage {
  src: string;
  alt: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "/gallery/image1.jpg",
    alt: "Project Site View 1",
  },
  {
    src: "/gallery/image2.jpg",
    alt: "Project Site View 2",
  },
  {
    src: "/gallery/image3.jpg",
    alt: "Project Site View 3",
  },
  {
    src: "/gallery/image4.jpg",
    alt: "Project Site View 4",
  },
];


// 4. ORIGINAL BRAND THEME

export const THEME = {
  primary: "#1A5D2C",
  secondary: "#0F3D1F",
  accent: "#D4A93A",
  white: "#FFFFFF",
  dark: "#0F2417",
};


// 5. PLOTZA PRICING

export const PRICE_DISPLAY = "₹2300/sqft";
export const PRICE_NUMERIC = 2300;