import researchCongressPreview from '../../accomplishments/2026 Intercollegiate Student Research Congress.pdf?preview=560'
import researchCongress from '../../accomplishments/2026 Intercollegiate Student Research Congress.pdf?url'
import ojtCertificate from '../../accomplishments/DOST OJT Certificate of Completion.pdf?url'
import introToGithubPreview from '../../accomplishments/Introduction to Github.pdf?preview=264'
import introToGithubPdf from '../../accomplishments/Introduction to Github.pdf?url'
import topcit from '../../accomplishments/TOPCIT Certificate.pdf?url'
import itsPreview from '../../certifications/ITS Software Development/ITS Software Development Certification.pdf?preview=560'
import itsCertificate from '../../certifications/ITS Software Development/ITS Software Development Certification.pdf?url'
import cv from '../../curriculum_vitae/src/CurriculumVitae.pdf?url'
import drawnCertificate from './figures/certificate.svg'
import nailFigure from './figures/nail-feature-classifier.svg'
import photoFile from './photo.webp'
import barangayShot from './screenshots/barangay-clearance-system.webp'
import feedbackShot from './screenshots/community-feedback-system.webp'
import damaShot from './screenshots/dama-braille-converter.webp'
import pcFlipperShot from './screenshots/pc-flipper-toolkit.webp'
import taskShot from './screenshots/task-management-system.webp'
import type { Completion } from './completions.ts'
import * as logos from './logos/index.ts'

export type Group<T> = { heading: string; items: T[] }

export type School = { school: string; degree: string; years: string }

export type Link = { label: string; url: string }

// Without a caption, the project's title is the caption
export type Image = { src: string; alt: string; width: number; height: number; caption?: string }

export type Project = {
  title: string
  summary: string
  stack: string[]
  dates: string
  repo?: string
  link?: string
  built: string[]
  size?: 'xl' | 'large' // Title size and buttons. Small when left out.
  image?: Image
}

// logo is the organisation's seal. color is a class in index.css for the stamp's edge. Leaf when left out.
export type Stamp = { logo: string; color?: 'red' | 'sun' }

export type Role = { role: string; org: string; start: string; end?: string; bullets: string[]; pdf?: string; stamp: Stamp }

export type Skill = { name: string; logo?: string }

// With a PDF or a preview it is a card, otherwise a line in a list
export type Credential = { title: string; issuer: string; date?: string; pdf?: string; preview?: string }

export const email = 'seanrei.ethan23@gmail.com'

export const github: Link = { label: 'GitHub', url: 'https://github.com/Shibarashii' }
export const linkedin: Link = { label: 'LinkedIn', url: 'https://www.linkedin.com/in/seanrei-valdeabella' }
export const cvLink: Link = { label: 'CV', url: cv }

export const photo: Image = {
  src: photoFile,
  alt: 'Seanrei Valdeabella, smiling in a graduation cap and gown with a Laguna State Polytechnic University medal.',
  width: 880,
  height: 1000,
  caption: 'LSPU, Class of 2026',
}

// TODO: draft from the CV, for Seanrei to edit
export const whoIAm: Group<string> = {
  heading: 'Who I Am',
  items: [
    'I’m a Computer Science graduate of Laguna State Polytechnic University, where I majored in Intelligent Systems. I build full-stack web applications and machine learning models. I interned as a back-end developer at the Department of Science and Technology, working on microservices and REST APIs in TypeScript and Node.js. I dedicate myself to life-long learning.',
  ],
}

export const education: Group<School> = {
  heading: 'Education',
  items: [
    {
      school: 'Laguna State Polytechnic University',
      degree: 'Bachelor of Science in Computer Science, Major in Intelligent Systems',
      years: 'Graduated July 2026',
    },
    {
      school: 'Saint Thomas Montessori Learning Center',
      degree: 'Secondary Education',
      years: 'Graduated May 2022',
    },
  ],
}

export const projects: Group<Project>[] = [
  {
    heading: 'Web Applications',
    items: [
      {
        title: 'PC Flipper Toolkit',
        size: 'xl',
        summary: 'Tracks the profit on every PC you flip, from the parts you buy to the final sale.',
        stack: ['React', 'TypeScript', 'Django REST Framework', 'PostgreSQL'],
        dates: '2026',
        repo: 'https://github.com/Shibarashii/pc-flipper-toolkit',
        link: 'https://pc-flipper-toolkit.vercel.app',
        image: {
          src: pcFlipperShot,
          alt: 'The landing page, headed “Track your profit on every PC you flip,” beside a diagram of a PC case with prices on its parts and a profit of ₱4,200.',
          width: 1389,
          height: 865,
          caption: 'The landing page',
        },
        built: [
          'Tracks each build from planning to sold: its parts, bundles and extra costs, with the profit and margin as they add up.',
          'Searches the EasyPC and PC Express catalogues while you edit a part, and fills in the price and shop you pick.',
          'Writes the build as a Facebook Marketplace post, with each part, its condition and the price.',
          'Stores money as Decimal and sends it as strings, so totals are exact to the centavo.',
          'Runs on Vercel (frontend), Render (API) and Neon (database), with a demo that needs no sign-up.',
        ],
      },
      {
        // Private repo, so no source link. Keep the system's real name and school off the site.
        title: 'Thesis Proposal Reviewer',
        summary: 'Scores a thesis concept paper and says what to fix before it reaches the panel.',
        stack: ['React', 'TypeScript', 'Express', 'SQLite', 'Ollama', 'Qwen 3.5 9B'],
        dates: '2026',
        built: [
          'Reads a paper the way a panelist would: an estimated score out of 100, a verdict, weaknesses quoted from the paper, and an improvement plan.',
          'Built a five-stage local LLM pipeline: a quality gate, a title check (Jaccard similarity), an idea check (the three closest past theses by word overlap, judged by the model), scoring with JSON-schema-constrained output that is validated and retried once, and a verdict.',
          'Caught 13 of 13 known duplicates in testing, and verified about 80% of the model’s quotes against the paper’s text (59% as exact matches).',
          'Tested the scores against real panel ratings with rules set before testing (MAE, Pearson r, QWK, AUC, confidence intervals, and mean and paper-length baselines); a Tobit calibration trained on 23 rated papers got pass/fail right for 17 of 23 in leave-one-out tests, against 12 for the majority baseline.',
          'Attempted QLoRA fine-tuning of Qwen with Unsloth on a free Colab T4 GPU; it ran out of GPU memory, so the app kept the calibrated base model.',
          'Lets students brainstorm with three AI personas, and faculty review a paper beside the AI’s evaluation.',
          'Runs Qwen 3.5 9B locally through Ollama, so no student paper is sent to an online AI service, and is covered by 157 automated tests.',
        ],
      },
      {
        title: 'Hitboxd',
        summary: 'Letterboxd, but for games.',
        stack: ['Python', 'Django'],
        dates: '2026',
        repo: 'https://github.com/Shibarashii/hitboxd',
        built: [
          'Searches games through the RAWG API, with pagination, and saves each opened game to the database so it is fetched only once.',
          'Lets members rate games from 1 to 5, with one log entry per member and game.',
          'Has sign-up and login, a member list, and profiles with a picture, featured games, followers and following.',
        ],
      },
    ],
  },
  {
    heading: 'AI & Machine Learning',
    items: [
      {
        title: 'Nail Feature Classifier',
        size: 'large',
        summary:
          'Deep learning image classification of 10 nail features from 7,258 dermatologist-verified images, built for the thesis “Probabilistic Detection of Systemic Diseases Using Deep Learning on Fingernail Biomarkers.”',
        stack: ['Python', 'PyTorch', 'CNNs', 'ViT', 'Grad-CAM'],
        dates: 'Sep to Nov 2025',
        repo: 'https://github.com/Shibarashii/nail-feature-classifier',
        image: {
          src: nailFigure,
          alt: 'Drawing of three fingertips, each with a heat spot on the nail that marks where the model looks.',
          width: 560,
          height: 360,
          caption: 'Where the model looks (illustration)',
        },
        built: [
          'Trained and compared five ImageNet-pretrained models (VGG-16, ResNet-50, EfficientNetV2-S, ConvNeXt-Tiny, and the SwinV2-T vision transformer) under four strategies: baseline, from-scratch, full fine-tuning, and gradual layer unfreezing.',
          'Reached 88.93% accuracy and 88.52% F1-score on a held-out test set with ConvNeXt-Tiny and gradual unfreezing, up from a 74.92% VGG-16 baseline.',
          'Handled class imbalance with weighted cross-entropy loss, trained with AdamW, a ReduceLROnPlateau scheduler, and early stopping, and built configurable model factories to run every experiment from one codebase.',
          'Built evaluation (precision, recall, F1-score, confusion matrices), Grad-CAM interpretability, and reproducibility tools; the thesis system calibrates predictions against the confusion matrix and feeds them into Bayesian inference to rank likely systemic diseases.',
        ],
      },
      {
        title: 'DAMA Braille Converter',
        size: 'large',
        summary: 'Turns photos of Filipino and English Grade 1 Braille into plain text.',
        stack: ['Python', 'YOLOv11', 'Flask', 'OpenCV', 'Llama 3.3 (Groq)'],
        dates: 'Dec 2025',
        repo: 'https://github.com/Shibarashii/DAMA-Filipino-Braille-Converter',
        image: {
          src: damaShot,
          alt: 'A photo of braille with a labeled box around each detected cell, next to the text it was converted to, which begins “all human beings are born free and equal in dignity and rights.”',
          width: 1220,
          height: 634,
          caption: 'Detected cells and the converted text',
        },
        built: [
          'Developed a YOLO-based OCR system that detects Filipino and English Grade 1 Braille characters and converts them into structured text, with LLM post-correction through Llama 3.3 70B on the Groq API (or a local model through Ollama).',
          'Trained a YOLOv11s detector on 67 Braille character classes, reaching 99.29% mAP@50, 87.17% mAP@50-95, 98.45% precision, and 98.01% recall on the validation set, and published the weights on Hugging Face.',
          'Integrated the Braille detection model with Flask to provide image-based Braille recognition and text conversion.',
          'Implemented bilingual text processing features, including line and sentence organization, Filipino/English spell checking, LLM-based error correction, missing-character detection, confidence scoring, and detailed reporting.',
        ],
      },
      {
        // Private repo, so no source link.
        title: 'Visually Learn Anything',
        summary: 'A Claude Code plugin that turns “how does X work?” into a short narrated explainer video.',
        stack: ['TypeScript', 'Claude Code', 'Subagents', 'Zod', 'Remotion', 'ElevenLabs', 'Kokoro'],
        dates: '2026',
        built: [
          'Makes a video with closed captions and a list of the sources every fact cites, through an eight-step agent workflow: learner check, web research, lesson plan, storyboard, validation, review, narration, and render.',
          'Structures each lesson with evidence-based instructional design (Merrill’s First Principles of Instruction and Mayer’s multimedia principles), enforced with a Zod schema by a validator before any narration is paid for.',
          'Built a render-review loop: it renders sampled frames and measures the drawn geometry to lint overlaps and overflow, then a critic subagent rules each flag and returns JSON fixes, for at most two rounds; a second “mute test” subagent must explain the mechanism from the frames alone.',
          'Cut the review’s image cost per frame by about 55% (half-resolution frames, and only the frames that change) after the first full run spent about 530k subagent tokens.',
          'Caches narration by a SHA-256 hash of each sentence and its neighbours, so re-renders pay only for changed sentences, with a free local voice (Kokoro) when there is no ElevenLabs key.',
          'Fits the video to the learner’s prior knowledge and goal, and builds whole courses of overview videos, deep dives, readings and self-marking quizzes; over 250 automated tests and 15 architecture decision records.',
        ],
      },
    ],
  },
  {
    heading: 'Desktop Applications',
    items: [
      {
        title: 'Automated Barangay Clearance System',
        summary: 'Generates printable barangay clearances from citizen data in Google Forms and Google Sheets.',
        stack: ['C#', '.NET', 'Windows Forms', 'SQLite'],
        dates: 'Dec 2024',
        repo: 'https://github.com/Shibarashii/automated-barangay-clearance-system',
        image: {
          src: barangayShot,
          alt: 'The Document page: a form filled in with sample details, next to a print preview of the barangay clearance it makes.',
          width: 1100,
          height: 617,
        },
        built: [
          'Led full-stack development of a password-protected desktop application that automated barangay clearance generation by syncing citizen data from Google Forms and Google Sheets.',
          'Implemented SQLite-based offline storage, smart multi-field search, approval workflows, date-filtered records history, real-time document previews, PDF printing, and .xlsx export using ClosedXML.',
          'Built secure configuration features, including SHA-256 password authentication, password recovery codes, dynamic Google Sheets settings, and service-account JSON key management.',
        ],
      },
      {
        title: 'Task Management System',
        summary: 'Manages projects, tasks and users, with role-based access and progress tracking.',
        stack: ['C#', '.NET', 'Windows Forms', 'MySQL', 'SendGrid'],
        dates: 'Dec 2023',
        repo: 'https://github.com/Shibarashii/task-management-system',
        image: {
          src: taskShot,
          alt: 'The admin dashboard: 2 of 6 projects and 8 of 15 tasks finished, and a table of projects with their progress, dates and status.',
          width: 1100,
          height: 594,
        },
        built: [
          'Built and maintained the backend, authoring the database schema and SQL deployment scripts for reproducible environment setup.',
          'Implemented core business logic and data integrity features: automated project progress and deadline-driven status updates, role-based access control, and a soft-delete cascade to prevent orphaned records.',
          'Integrated SendGrid-based password recovery and image compression/preview for task completion submissions, and added server-side validation plus search/filter/sort support to improve reliability and usability.',
        ],
      },
      {
        title: 'Community Suggestion and Feedback System',
        summary: 'Lets community members send suggestions to their barangay, with an admin inbox that flags spam.',
        stack: ['C#', '.NET', 'Windows Forms', 'MySQL'],
        dates: 'Dec 2023',
        repo: 'https://github.com/Shibarashii/community-suggestion-and-feedback-system',
        image: {
          src: feedbackShot,
          alt: 'The admin dashboard, with counts of total mail, mail received today, unread mail and spam.',
          width: 1100,
          height: 615,
        },
        built: [
          'Developed and maintained the backend architecture and database schema, implementing secure admin authentication, mail lifecycle operations (inbox, starred, spam, trash), and dashboard queries to surface key metrics.',
          'Designed and implemented a simple keyword-based spam detection system and blacklist management that loads spam words from the database and uses regex word-boundary matching across email, subject, and body to compute a spam score and flag submissions; included admin controls to manage the blacklist and restore false positives.',
          'Implemented robust input and attachment handling for submissions, enforcing validation rules, support for image attachments, and provided SQL import and connection configuration for easy local deployment.',
        ],
      },
    ],
  },
  { heading: 'Hardware & Homelab', items: [] },
]

export const experience: Group<Role>[] = [
  {
    heading: 'Work & Internships',
    items: [
      {
        role: 'Back-End Developer Intern',
        org: 'Department of Science and Technology (remote, based in Taguig City, Philippines)',
        start: 'January 2026',
        end: 'April 2026',
        bullets: [
          'Developed and maintained microservices and REST APIs using TypeScript and Node.js.',
          'Implemented user stories across backend services, translating requirements into features.',
          'Integrated Apache Kafka to support reliable asynchronous communication between microservices.',
          'Created comprehensive unit tests with Jest to improve code reliability and regression coverage.',
          'Conducted code reviews focused on maintainability, performance, and adherence to backend development standards.',
          'Facilitated knowledge-transfer sessions for peers and new team members on backend systems and development practices.',
        ],
        pdf: ojtCertificate,
        stamp: { logo: logos.dost },
      },
    ],
  },
  {
    heading: 'Leadership',
    items: [
      {
        role: 'Project Manager and Model Developer',
        org: 'Undergraduate Thesis, LSPU Santa Cruz',
        start: '2025',
        end: '2026',
        bullets: [
          'Directed a three-person project team, coordinating task assignments, roles, deadlines, project scope, and timeline.',
          'Managed team communication and served as the central point for progress updates, task coordination, and conflict resolution.',
          'Maintained project momentum and team morale through active coordination, clear communication, and timely support.',
        ],
        stamp: { logo: logos.lspu, color: 'red' },
      },
      {
        role: 'Team Leader, Lead Developer',
        org: 'Software Engineering, LSPU Santa Cruz',
        start: '2025',
        end: '2026',
        bullets: [
          'Oversaw project progress by coordinating team members, assigning tasks, and tracking development priorities.',
          'Contributed the majority of the codebase, implementing core features and functionality.',
          'Analyzed and reviewed team members’ code to ensure quality and consistency before merging changes into the main codebase.',
        ],
        stamp: { logo: logos.lspu, color: 'sun' },
      },
    ],
  },
]

// No logo means a lettered sticker
export const skills: Group<Skill>[] = [
  {
    heading: 'Languages',
    items: [
      { name: 'Python', logo: logos.python },
      { name: 'JavaScript', logo: logos.javascript },
      { name: 'TypeScript', logo: logos.typescript },
      { name: 'C#', logo: logos.csharp },
      { name: 'SQL' },
    ],
  },
  {
    heading: 'Frontend',
    items: [
      { name: 'HTML', logo: logos.html },
      { name: 'CSS', logo: logos.css },
      { name: 'Bootstrap', logo: logos.bootstrap },
      { name: 'Tailwind CSS', logo: logos.tailwindcss },
      { name: 'React', logo: logos.react },
      { name: 'Vite', logo: logos.vite },
    ],
  },
  {
    heading: 'Backend',
    items: [
      { name: 'Node.js', logo: logos.nodejs },
      { name: 'Express.js', logo: logos.express },
      { name: 'Django', logo: logos.django },
      { name: '.NET', logo: logos.dotnet },
      { name: 'Kafka', logo: logos.kafka },
    ],
  },
  {
    heading: 'Databases',
    items: [
      { name: 'PostgreSQL', logo: logos.postgresql },
      { name: 'MySQL', logo: logos.mysql },
      { name: 'SQLite', logo: logos.sqlite },
      { name: 'Neon', logo: logos.neon },
    ],
  },
  {
    heading: 'Data & Machine Learning',
    items: [
      { name: 'PyTorch', logo: logos.pytorch },
      { name: 'scikit-learn', logo: logos.scikitlearn },
      { name: 'pandas', logo: logos.pandas },
      { name: 'NumPy', logo: logos.numpy },
      { name: 'Matplotlib', logo: logos.matplotlib },
    ],
  },
  {
    heading: 'Deployment',
    items: [
      { name: 'Docker', logo: logos.docker },
      { name: 'Vercel', logo: logos.vercel },
      { name: 'Render', logo: logos.render },
    ],
  },
  {
    heading: 'Developer Tools',
    items: [
      { name: 'Git', logo: logos.git },
      { name: 'VS Code', logo: logos.vscode },
      { name: 'Visual Studio', logo: logos.visualstudio },
      { name: 'Claude Code', logo: logos.claudecode },
      { name: 'Antigravity', logo: logos.antigravity },
      { name: 'Postman', logo: logos.postman },
      { name: 'Figma', logo: logos.figma },
      { name: 'Google Colab', logo: logos.googlecolab },
    ],
  },
  {
    heading: 'Operating Systems',
    items: [
      { name: 'Windows', logo: logos.windows },
      { name: 'Linux', logo: logos.linux },
      { name: 'Ubuntu', logo: logos.ubuntu },
      { name: 'Linux Mint', logo: logos.linuxmint },
      { name: 'Arch Linux', logo: logos.archlinux },
      { name: 'Fedora Linux', logo: logos.fedora },
    ],
  },
]

export const credentials: Group<Credential>[] = [
  {
    heading: 'Certifications',
    items: [
      {
        title: 'ITS Software Development',
        issuer: 'Certiport (Pearson VUE)',
        date: '2026-04-30',
        pdf: itsCertificate,
        preview: itsPreview,
      },
    ],
  },
  {
    heading: 'Assessments',
    items: [
      {
        title: 'TOPCIT Level 2',
        issuer: 'Institute for Information & Communications Technology Promotion',
        date: '2025-12-10',
        pdf: topcit,
        // Its first page shows a photo, birth date and score
        preview: drawnCertificate,
      },
    ],
  },
  {
    heading: 'Eligibility',
    // TODO: Seanrei's exam date. The card shows no date until then.
    items: [{ title: 'Civil Service Professional', issuer: 'Civil Service Commission', preview: drawnCertificate }],
  },
  {
    heading: 'Awards & Recognition',
    items: [
      { title: 'Best in Thesis', issuer: 'Laguna State Polytechnic University' },
      {
        title: '2026 Intercollegiate Student Research Congress',
        issuer: 'Laguna State Polytechnic University',
        date: '2026-05-21',
        pdf: researchCongress,
        preview: researchCongressPreview,
      },
      { title: 'DOST Scholar (2022 to 2026)', issuer: 'Department of Science and Technology' },
      { title: 'With High Honors', issuer: 'Saint Thomas Montessori Learning Center' },
      { title: 'Research Awardee', issuer: 'Saint Thomas Montessori Learning Center' },
      { title: 'Oral Defense Awardee', issuer: 'Saint Thomas Montessori Learning Center' },
      { title: 'Best in Science', issuer: 'Saint Thomas Montessori Learning Center' },
      { title: 'Academic Excellence Award', issuer: 'Saint Thomas Montessori Learning Center' },
    ],
  },
]

// Listed by hand because its file name has no date
export const introToGithub: Completion = {
  date: '2024-02-08',
  issuer: 'Microsoft Learn Student Ambassadors',
  title: 'Introduction to GitHub',
  kind: 'course',
  url: introToGithubPdf,
  preview: introToGithubPreview,
}

export const writeToMe: Group<string> = {
  heading: 'Write to Me',
  items: ['Hiring, or have a question about a project? Send me an email and I’ll write back.'],
}

export const findMeOnline: Group<Link> = { heading: 'Find Me Online', items: [linkedin, github, cvLink] }
