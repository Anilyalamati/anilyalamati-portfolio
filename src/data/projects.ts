import type { Project } from '../types';

/**
 * Central project configuration backed by verified repositories and
 * confirmed coursework. Only confirmed capabilities, technologies,
 * live URLs, and GitHub links are listed here.
 */
export const projects: Project[] = [
  {
    id: 'easytrip',
    title: 'EasyTrip',
    tagline: 'AI Travel Companion',
    description:
      'A full-stack travel companion web app featuring trip itinerary planning, interactive Leaflet route maps, booking flows, and travel assistance.',
    status: 'live',
    statusLabel: 'Live Demo',
    featured: true,
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Leaflet'],
    features: [
      'Helps travelers plan trips with day-by-day itineraries',
      'Interactive Leaflet map and safer route guidance',
      'Destination discovery and booking hub',
    ],
    liveUrl: 'https://easytrip-travel.vercel.app',
    repoUrl: 'https://github.com/Anilyalamati/easytrip-web',
    previewSeed: 'easytrip',
  },
  {
    id: 'godavari-emergency',
    title: 'Godavari Emergency Response System',
    tagline: 'Hackathon prototype — not a real emergency dispatch service',
    description:
      'A software-only hackathon prototype for Godavari Pushkaralu exploring offline-capable incident intake, operator triage, team dispatch recommendation, and SHA-256 public status tracking.',
    status: 'academic',
    statusLabel: 'Hackathon Prototype',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Supabase', 'Leaflet'],
    features: [
      'IndexedDB offline incident intake queue and SHA-256 public tracking',
      'Operator triage map, team assignment, and overdue escalation worker',
      'Bilingual English & Telugu interface (synthetic demo data only)',
    ],
    caveat:
      'Hackathon prototype only — does not connect to police, fire, ambulance, or official 112 emergency dispatch services.',
    repoUrl: 'https://github.com/Anilyalamati/godavari-emergency-response-system',
    previewSeed: 'godavari',
  },
  {
    id: 'deepfake-detection',
    title: 'Deepfake Detection System',
    tagline: 'DeepDetect — image & video forensics',
    description:
      'A B.Tech CSE prototype for analyzing uploaded images and videos using classical image-forensics checks (Error Level Analysis and noise/sharpness consistency) with a detection dashboard and browser history.',
    status: 'academic',
    statusLabel: 'Academic Project',
    tech: ['Python', 'Flask', 'OpenCV', 'NumPy', 'JavaScript'],
    features: [
      'Drag-and-drop image and video upload with server-side validation',
      'Classical forensics pipeline using OpenCV, NumPy, and Pillow',
      'Confidence breakdown dashboard and per-browser detection history',
    ],
    repoUrl: 'https://github.com/Anilyalamati/deepdetect-app',
    previewSeed: 'deepdetect',
  },
  {
    id: 'online-quiz',
    title: 'Online Quiz Management System',
    tagline: 'Role-based quiz & analytics platform',
    description:
      'A web-based quiz platform with separate Admin and Student portals for creating timed MCQ quizzes, assigning assessments, and reviewing instant score breakdowns and reports.',
    status: 'academic',
    statusLabel: 'Full-Stack Web App',
    tech: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'Bootstrap 5', 'Jinja2'],
    features: [
      'Admin portal for student, quiz, question, and report management',
      'Student portal with timed MCQ quizzes, live progress bar, and instant scoring',
      'Frosted-glass Bootstrap 5 UI with light/dark theme support',
    ],
    repoUrl: 'https://github.com/Anilyalamati/Onine-Quiz-Management-System',
    previewSeed: 'quiz',
  },
  {
    id: 'student-portal',
    title: 'Student Management Portal',
    tagline: 'SVPEC student directory & CI build demo',
    description:
      'A multi-page web portal for Sanketika Vidya Parishad Engineering College to add, view, and manage student records in the browser using localStorage, paired with Jenkins Poll SCM build checks.',
    status: 'academic',
    statusLabel: 'Web App & CI',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'localStorage', 'Jenkins CI'],
    features: [
      'Multi-page portal (Home, Students directory, Add Student form)',
      'Client-side student record management persisted in localStorage',
      'Configured for automated file verification with Jenkins Poll SCM',
    ],
    repoUrl: 'https://github.com/Anilyalamati/student-webapp',
    previewSeed: 'student',
  },
  {
    id: 'devops-cicd',
    title: 'DevOps CI/CD Pipeline',
    tagline: 'Jenkins, Maven & Tomcat WAR deployment',
    description:
      'A Java 21 Maven web application packaged as a WAR archive and deployed automatically to Apache Tomcat via a GitHub, Jenkins, and Maven CI/CD pipeline.',
    status: 'academic',
    statusLabel: 'DevOps Pipeline',
    tech: ['Java 21', 'Maven', 'Jenkins', 'Apache Tomcat', 'JSP'],
    features: [
      'Maven WAR build configuration (devops-webapp)',
      'Automated Jenkins build and Apache Tomcat deployment workflow',
    ],
    repoUrl: 'https://github.com/Anilyalamati/student-webapp-tomcat-demo',
    previewSeed: 'devops',
  },
  {
    id: 'ml-recommender',
    title: 'Machine Learning Recommendation System',
    tagline: 'Recommendation modeling',
    description:
      'My machine-learning recommendation-system work. A full breakdown — data preparation, model development, recommendation logic and evaluation — will be added once it has been confirmed against the implementation.',
    status: 'pending',
    statusLabel: 'Write-up coming soon',
    tech: ['Machine Learning'],
    features: [],
    previewSeed: 'recommender',
  },
  {
    id: 'ml-academic-experiments',
    title: 'Machine Learning — Academic Experiments',
    tagline: 'Coursework experiments',
    description:
      'A set of academic machine-learning experiments covering classification, clustering and model evaluation. This is coursework, grouped into one entry rather than presented as separate products.',
    status: 'academic',
    statusLabel: 'Academic Coursework',
    tech: [
      'K-Nearest Neighbors',
      'Regression',
      'Decision Trees',
      'Random Forest',
      'Bias–Variance Analysis',
      'Cross-Validation',
      'K-Means',
      'EM Clustering',
    ],
    features: [],
    previewSeed: 'experiments',
  },
];
