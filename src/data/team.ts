import { DeveloperProfile, DeployedProject } from '../types';
import muneebPhoto from '../assets/images/muneeb.jpg';
import hitmsEatsImg from '../assets/images/hitms-eats.jpg';

/**
 * Solo Developer Profile & Featured Deployed Projects
 */
export const LEAD_DEVELOPER: DeveloperProfile = {
  id: 'muneeb',
  name: 'Muhammad Muneeb',
  studentId: '1387927',
  program: 'Hyderabad Institute for Technology and Management Sciences (HITMS)',
  role: 'Solo Full-Stack Developer & AI Integrator',
  tagline: 'Designing and deploying real-time campus web apps powered by React, Firebase & Gemini AI.',
  bio: 'Sole developer behind the HITMS Digital Voting System. Focused on building practical, production-ready campus platforms combining real-time cloud databases, secure authentication, intuitive UI/UX, and AI-powered features.',
  location: 'Hyderabad, Pakistan',
  email: 'muhammadmuneebims@gmail.com',
  photoUrl: muneebPhoto,
  githubUrl: 'https://github.com/muneebims',
  linkedinUrl: 'https://www.linkedin.com/in/muneebims',
  skills: [
    'React & TypeScript',
    'Tailwind CSS',
    'Firebase Firestore & Auth',
    'Gemini AI & AI Studio',
    'JavaScript / HTML / CSS',
    'Git & Vercel CI/CD',
  ],
};

// Kept for backward compatibility if any other component imports DEVELOPER_TEAM
export const DEVELOPER_TEAM: DeveloperProfile[] = [LEAD_DEVELOPER];

/**
 * Add future deployed projects to this array to display them automatically.
 */
export const FEATURED_PROJECTS: DeployedProject[] = [
  {
    id: 'hitms-eats',
    title: 'HITMS EATS',
    tagline: 'Smart Campus. Smarter Dining.',
    subtitle: 'AI-Powered Campus Cafeteria Ordering & Management Platform',
    description:
      'Semester project for the Software Construction and Development (SCD) Lab at HITMS, designed to modernize campus food ordering, kitchen workflows, and personalized meal discovery with Gemini AI.',
    badge: 'Live • AI Powered',
    liveUrl: 'https://hitms-eats.ai.studio/',
    imageUrl: hitmsEatsImg,
    credit: 'SCD Lab Semester Project • Guided by Miss Madina Ali',
    techStack: [
      'Gemini AI',
      'Google AI Studio',
      'Firebase Firestore',
      'Firebase Auth',
      'HTML / CSS / JS',
    ],
    features: [
      {
        title: 'Student Portal',
        points: [
          'Browse food items, categories, prices, and live availability.',
          'Add products to cart, place orders, and track order status in real time.',
          'Supports both Cash on Pickup and Demo Wallet payments.',
        ],
      },
      {
        title: 'EatsAI Recommendations',
        points: [
          'Smart meal suggestions tailored to your daily budget.',
          'Compare cafeteria items side-by-side using nutritional info.',
          'Discover meals filtered by calories and protein goals.',
        ],
      },
      {
        title: 'Kitchen Management',
        points: [
          'View incoming student orders instantly as they arrive.',
          'Manage preparation queues without paper slips.',
          'Update live statuses: Confirmed → Preparing → Ready → Collected.',
        ],
      },
      {
        title: 'Admin Dashboard',
        points: [
          'Manage menu items, pricing, nutrition info, and food images.',
          'Control live product availability and inventory.',
          'Monitor cafeteria orders and view operational analytics.',
        ],
      },
    ],
  },
];
