// Project data for the Projects section.
// To add a project: put its images in src/assets/projects/<name>/, import them
// here and add an entry. The first media item is the cover shown in the grid.
// `tile` sets the shape of the project's tile: 'wide' spans two columns, 'tall' spans
// two rows on large screens; leave it out for a regular tile. The grid fills in order.
// `coverPosition` is the part of the cover to keep when a tile crops it.

import wsCover from '../assets/projects/writing-studio/cover.webp';
import wsDemo from '../assets/projects/writing-studio/demo.mp4';
import wsDemoPoster from '../assets/projects/writing-studio/demo-poster.webp';
import wsSessionsByWeek from '../assets/projects/writing-studio/sessions-by-week.webp';
import wsSessionsByHour from '../assets/projects/writing-studio/sessions-by-hour.webp';
import wsPopularCourses from '../assets/projects/writing-studio/popular-courses.webp';

import raCover from '../assets/projects/resume-analyzer/cover.webp';
import raUpload from '../assets/projects/resume-analyzer/upload.webp';
import raReady from '../assets/projects/resume-analyzer/ready-to-analyze.webp';
import raFeedback from '../assets/projects/resume-analyzer/feedback.webp';

import atHero from '../assets/projects/attira/hero.webp';
import atProblem from '../assets/projects/attira/problem.webp';
import atHowItWorks from '../assets/projects/attira/how-it-works.webp';
import atFeatures from '../assets/projects/attira/features.webp';

export const projects = [
  {
    id: 'writing-studio',
    title: 'Writing Studio & Tutoring Center',
    description:
      'Booking and reporting platform for Keiser University’s tutoring center, on web and mobile. Students book sessions from a shared calendar, tutors accept requests by email, and admins track attendance and the most requested courses. I built the Node.js/Express API, JWT authentication and the React Native app.',
    technologies: ['React', 'React Native', 'Node.js', 'Express', 'MySQL', 'MongoDB'],
    repository: 'https://github.com/Spidey456/Tutoring_Center_System_Mobile',
    repositoryLabel: 'Mobile app code',
    tile: 'wide',
    media: [
      { type: 'image', src: wsCover, alt: 'Admin dashboard, mobile app and scheduling calendar' },
      {
        type: 'video',
        src: wsDemo,
        poster: wsDemoPoster,
        alt: 'Demo: a student signs in, finds a tutor, books a session and the tutor gets the request by email',
      },
      { type: 'image', src: wsSessionsByWeek, alt: 'Admin reports: completed and cancelled sessions by week' },
      { type: 'image', src: wsSessionsByHour, alt: 'Admin reports: sessions by time of day' },
      { type: 'image', src: wsPopularCourses, alt: 'Admin reports: most requested courses' },
    ],
  },
  {
    id: 'attira',
    title: 'ATTIRA',
    description:
      'Spanish-language landing page for a mobile app that uses AI to plan daily outfits from the clothes you already own. It explains the problem, walks through the four-step onboarding in an interactive phone mockup, and ends with the sign-up call to action.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    repository: 'https://github.com/Spidey456/Attira_landing',
    tile: 'tall',
    // Keeps the phone mockup (right side) in the tall tile and the headline in wide crops
    coverPosition: '100% 45%',
    media: [
      { type: 'image', src: atHero, alt: 'Hero section with the app’s outfit feed on a phone' },
      { type: 'image', src: atProblem, alt: 'The problem: deciding what to wear every morning' },
      { type: 'image', src: atHowItWorks, alt: 'How it works: four steps, with the style quiz on a phone' },
      { type: 'image', src: atFeatures, alt: 'Features and the download call to action' },
    ],
  },
  {
    id: 'resume-analyzer',
    title: 'AI Resume Analyzer',
    description:
      'Upload a PDF or TXT resume, name the role you’re aiming for, and get a structured review from OpenAI: formatting and ATS problems, weak spots in each section, and concrete improvements tailored to that role.',
    technologies: ['Python', 'Streamlit', 'OpenAI API', 'PyPDF2'],
    repository: 'https://github.com/Spidey456/Resume-Analyzer',
    media: [
      { type: 'image', src: raCover, alt: 'Resume upload form and the AI review' },
      { type: 'image', src: raUpload, alt: 'Upload a resume and choose a target role' },
      { type: 'image', src: raReady, alt: 'Resume uploaded and ready to analyze for a software engineer role' },
      { type: 'image', src: raFeedback, alt: 'Structured feedback with recommendations for the target role' },
    ],
  },
];
