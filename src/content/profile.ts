export const profile = {
	name: 'Rathdaro Kuy',
	shortName: 'Daro',
	role: 'Software Engineer',
	intro:
		'I’m Kuy Rathdaro, a software engineer and self-taught ethical hacker. I like knowing how things work, how they fail, and how to make them better.',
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
			current: true,
		},
		{
			period: 'Oct 2021 – Oct 2024',
			title: 'Senior Backend Developer, Tech Lead',
			company: 'IntechDev',
			text: 'Built and maintained microservices and applications with NestJS and NoSQL databases. Conducted code reviews and helped junior developers solve technical problems.',
			stack: ['Node.js', 'NestJS', 'NoSQL'],
			current: false,
		},
		{
			period: 'Jul 2021 – Sep 2021',
			title: 'Information Security Intern',
			company: 'Prince Bank',
			text: 'Carried out penetration tests and vulnerability assessments across servers, mobile apps, web APIs, and networks. Reported the findings and gave security awareness training.',
			stack: ['Penetration testing', 'Vulnerability assessment'],
			current: false,
		},
		{
			period: '2017 – 2021',
			title: 'PHP Developer',
			company: 'ALLWEB',
			text: 'Built and maintained reliable, reusable PHP web applications, and applied security practices based on OWASP guidance.',
			stack: ['PHP', 'PostgreSQL', 'OWASP'],
			current: false,
		},
	],
	skills: [
		{ area: 'Backend', note: 'APIs and services', items: ['Node.js', 'NestJS', 'Express', 'Laravel'] },
		{ area: 'Frontend', note: 'Web applications', items: ['Angular', 'Astro', 'Tailwind CSS'] },
		{ area: 'Languages', note: 'What I write in', items: ['TypeScript', 'JavaScript', 'Python', 'PHP'] },
		{ area: 'Databases', note: 'SQL and NoSQL', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
		{ area: 'Security', note: 'On the job and self-taught', items: ['Penetration testing', 'Vulnerability assessment', 'OWASP'] },
		{ area: 'Delivery', note: 'Tools and people', items: ['Git', 'Docker', 'GitLab CI/CD', 'Team leadership'] },
	],
} as const;
