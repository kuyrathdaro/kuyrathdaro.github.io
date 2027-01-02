import type { ImageMetadata } from 'astro';
import khEnWishModerator from '../assets/projects/kh-en-wish-moderator.jpg';
import khEnWishModeratorDemo from '../assets/projects/kh-en-wish-moderator.mp4';
import diabetesPrediction from '../assets/projects/diabetes-prediction.jpg';
import diabetesPredictionDemo from '../assets/projects/diabetes-prediction.mp4';
import rockVsMine from '../assets/projects/rock-vs-mine.jpg';
import rockVsMineDemo from '../assets/projects/rock-vs-mine.mp4';

interface Project {
	title: string;
	text: string;
	stack: string[];
	url: string;
	image: ImageMetadata;
	imageAlt: string;
	/** A short silent demo that plays over the image. */
	video?: string;
	topic: 'build' | 'break' | 'play';
}

const projects: Project[] = [
	{
		title: 'Khmer/English Wish Moderator',
		text: 'A web app and HTTP API that checks wishes in Khmer, Romanized Khmer, or English and flags rude ones using a fine-tuned XLM-RoBERTa model. Includes batch checks, API keys, and an admin workspace.',
		stack: ['React', 'FastAPI', 'Python', 'PyTorch', 'Transformers', 'Docker'],
		url: 'https://github.com/kuyrathdaro/kh-en-wish-moderator',
		image: khEnWishModerator,
		imageAlt: 'Screenshot of the Khmer/English Wish Moderator app: a polite Khmer wedding wish in the checker form, and the moderation result showing Safe with a 0% rudeness score',
		video: khEnWishModeratorDemo,
		topic: 'build',
	},
	{
		title: 'Diabetes Prediction',
		text: 'A full-stack web app that estimates diabetes risk from lab results, from ten questions with no blood test, or for the next 10 years. It shows what\'s behind each estimate.',
		stack: ['Nuxt', 'TypeScript', 'FastAPI', 'Python', 'scikit-learn', 'PostgreSQL', 'Docker'],
		url: 'https://github.com/kuyrathdaro/diabetes-prediction',
		image: diabetesPrediction,
		imageAlt: 'Screenshot of the Diabetes Prediction app: three ways to estimate, a guide to whom the chosen one suits, and the form beside a 72% estimate',
		video: diabetesPredictionDemo,
		topic: 'build',
	},
	{
		title: 'Rock vs Mine',
		text: 'A web app that predicts whether a sonar reading comes from a rock or a mine. It says how sure the model is, and an animated ocean reacts to each result.',
		stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'scikit-learn', 'Docker'],
		url: 'https://github.com/kuyrathdaro/rock-vs-mine',
		image: rockVsMine,
		imageAlt: 'Screenshot of the Rock vs Mine app: a sonar reading as a bar chart, and the result, a mine with 93% confidence, over an underwater scene',
		video: rockVsMineDemo,
		topic: 'build',
	},
];

export const profile = {
	name: 'Rathdaro Kuy',
	shortName: 'Daro',
	role: 'Software Engineer',
	intro:
		'I’m a software engineer with a hacker’s curiosity. I take things apart to see how they work, then put them back together better. And when the screen goes dark, the guitar comes out.',
	github: 'https://github.com/kuyrathdaro',
	linkedin: 'https://www.linkedin.com/in/kuyrathdaro',
	x: 'https://x.com/0xdaro',
	tiktok: 'https://www.tiktok.com/@daro_on_acoustic',
	email: 'rathdaro.kuy@hotmail.com',
	location: '',
	metaDescription:
		'Rathdaro Kuy is a software engineer, self-taught ethical hacker, and guitar player.',
	pursuits: [
		{ verb: 'Build', title: 'Software Engineering', text: 'Reliable applications and the systems behind them.' },
		{ verb: 'Break', title: 'Ethical Hacking', text: 'Self-taught in security. I learn how systems fail so I can build safer ones.' },
		{ verb: 'Play', title: 'Guitar', text: 'What I reach for when the laptop closes. Try a chord below.' },
	],
	// Listed newest first.
	experience: [
		{
			period: 'Oct 2024 – Present',
			title: 'Senior Software Engineer',
			company: 'Polygram Solutions',
			text: 'I build and maintain Node.js backends and Angular front ends, and guide junior developers through technical problems.',
			stack: ['Node.js', 'Angular', 'MongoDB'],
			topic: 'build',
			current: true,
		},
		{
			period: 'Oct 2021 – Oct 2024',
			title: 'Senior Backend Developer, Tech Lead',
			company: 'IntechDev',
			text: 'Built and maintained microservices and applications with NestJS and NoSQL databases. Conducted code reviews and helped junior developers solve technical problems.',
			stack: ['Node.js', 'NestJS', 'NoSQL'],
			topic: 'build',
			current: false,
		},
		{
			period: 'Jul 2021 – Sep 2021',
			title: 'Information Security Intern',
			company: 'Prince Bank',
			text: 'Carried out penetration tests and vulnerability assessments across servers, mobile apps, web APIs, and networks. Reported the findings and gave security awareness training.',
			stack: ['Penetration testing', 'Vulnerability assessment'],
			topic: 'break',
			current: false,
		},
		{
			period: '2017 – 2021',
			title: 'PHP Developer',
			company: 'ALLWEB',
			text: 'Built and maintained reliable, reusable PHP web applications, and applied security practices based on OWASP guidance.',
			stack: ['PHP', 'PostgreSQL', 'OWASP'],
			topic: 'build',
			current: false,
		},
	],
	projects,
	skills: [
		{ area: 'Backend', topic: 'build', note: 'APIs and services', items: ['Node.js', 'NestJS', 'Express', 'Laravel'] },
		{ area: 'Frontend', topic: 'build', note: 'Web applications', items: ['Angular', 'Astro', 'Tailwind CSS'] },
		{ area: 'Languages', topic: 'build', note: 'What I write in', items: ['TypeScript', 'JavaScript', 'Python', 'PHP'] },
		{ area: 'Databases', topic: 'build', note: 'SQL and NoSQL', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
		{ area: 'Security', topic: 'break', note: 'On the job and self-taught', items: ['Penetration testing', 'Vulnerability assessment', 'OWASP'] },
		{ area: 'Delivery', topic: 'build', note: 'Tools and people', items: ['Git', 'Docker', 'GitLab CI/CD', 'Team leadership'] },
	],
} as const;
