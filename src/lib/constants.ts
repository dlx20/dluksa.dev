import { FiGithub, FiHome, FiFolder, FiBook, FiFile, FiMail } from 'react-icons/fi';
import { TbBrandLinkedin } from 'react-icons/tb';
import { HiOutlineMail } from 'react-icons/hi';
import { IconType } from 'react-icons';



export const SITE_URL = 'https://dluksa.dev'

// Site navigation
export const navLinks: {id: string; title: string; url: string, icon: IconType}[] = [
    { id: '0', title: 'Home', url: '/', icon: FiHome },
    { id: '1', title: 'Projects', url: '/projects', icon: FiFolder },
    { id: '2', title: 'Notes', url: '/notes', icon: FiBook },
    { id: '3', title: 'Resume', url: '/resume', icon: FiFile },
    { id: '4', title: 'Contact', url: '/contact', icon: FiMail },
];

// Socials

export const SocialLinks: {title: string; icon: IconType; url: string}[] = [
    {
        title: 'LinkedIn',
        icon: TbBrandLinkedin,
        url: 'https://www.linkedin.com/in/dovydas-luk/'
    },
    {
        title: 'Mail',
        icon: HiOutlineMail,
        url: '/contact'
    },
    {
        title: 'GitHub',
        icon: FiGithub,
        url: 'https://github.com/dlx20'
    },
]


// Status

export const NowStatus = [
    {
        title: 'Status',
        description: 'Open to full-stack and machine learning roles, particularly opportunities that combine Next.js, modern web technologies, and AI/ML.',
    },
    {
        title: 'Focus',
        description: 'Full-stack Next.js and machine learning.',
    },
    {
        title: 'Base',
        description: 'London, UK',
    },
    {
        title: 'Learning',
        description: 'Advanced Next.js and full-stack engineering.',
    },
] 

// Core Stack / Skills
export const Skills: { section: string; technologies: string[] }[] = [
    {
        section: 'Frontend',
        technologies: ['TypeScript', 'React', 'Next.js', 'Tailwindcss', 'HTML', 'CSS'],
    },
    {
        section: 'Backend',
        technologies: ['Python', 'Django', 'Node.js', 'PostgreSQL', 'Supabase'],
    },
    {
        section: 'Machine learning',
        technologies: ['PyTorch', 'TensorFlow', 'OpenCV', 'scikit-learn', 'NumPy', 'C++'],
    },
    {
        section: 'Infrastructure',
        technologies: ['Docker', 'Vercel', 'GitHub', 'Google-Cloud'],
    },
];


