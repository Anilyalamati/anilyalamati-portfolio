import type { Certification } from '../types';

export const certifications: Certification[] = [
  {
    id: 'sih-2026-winner',
    title: 'Smart India Hackathon 2026 – Winner',
    category: 'Hackathon Win',
    issuer: 'Sanketika Vidya Parishad Engineering College',
    image: '/certificates/sih-2026-winning.webp',
    imageAlt:
      'Smart India Hackathon 2026 Internal Hackathon Winner certificate awarded by Sanketika Vidya Parishad Engineering College',
    details: [
      { label: 'Date', value: '25 September 2026' },
      { label: 'Achievement', value: 'Internal Hackathon Winner' },
      { label: 'Problem Statement', value: 'SIH25002' },
    ],
  },
  {
    id: 'datapro-internship',
    title: 'Python – Django / Flask Internship',
    category: 'Internship',
    issuer: 'Datapro Computers Pvt. Ltd.',
    image: '/certificates/datapro-internship.webp',
    imageAlt:
      'Certificate of Internship in Python – Django / Flask from Datapro Computers Pvt. Ltd.',
    details: [
      { label: 'Duration', value: '15 May 2026 – 15 July 2026' },
      { label: 'Focus', value: 'Practical skills in Data Analytics' },
    ],
  },
  {
    id: 'nptel-iot',
    title: 'Introduction to Internet of Things',
    category: 'NPTEL · IIT Kharagpur',
    issuer: 'NPTEL – IIT Kharagpur',
    image: '/certificates/nptel-iot-certificate.webp',
    imageAlt:
      'NPTEL Online Certification from IIT Kharagpur for Introduction to Internet of Things with 75% score',
    details: [
      { label: 'Score', value: '75%' },
      { label: 'Duration', value: '12 weeks' },
      { label: 'Period', value: 'July – October 2026' },
    ],
  },
];
