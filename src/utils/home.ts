import type { Lang } from "./projectes";

export type HomeProject = {
	title: string;
	description: string;
	year: string;
	stack: string[];
	link: string;
	linkLabel: string;
};

export type HomeContent = {
	pageTitle: string;
	profile: {
		name: string;
		role: string;
		location: string;
		summary: string;
		email: string;
		availability: string;
		focus: string[];
	};
	stats: { label: string; value: string }[];
	highlights: string[];
	hero: {
		eyebrow: string;
		suffix: string;
		panelLabel: string;
	};
	about: {
		eyebrow: string;
		title: string;
		body: string;
		toneTitle: string;
		toneBody: string;
		toneLink: string;
	};
	projects: {
		eyebrow: string;
		title: string;
		items: HomeProject[];
	};
	contact: {
		eyebrow: string;
		title: string;
		body: string;
		backLabel: string;
		ctaLabel: string;
	};
};

type HomeModule = {
	frontmatter: HomeContent;
	file: string;
};

const modules = import.meta.glob("../content/home/*.md", {
	eager: true,
}) as Record<string, HomeModule>;

const parseFilePath = (file: string) => {
	const normalized = file.replace(/\\/g, "/");
	const fileName = normalized.split("/").pop() ?? "";
	const lang = fileName.replace(/\.md$/, "");
	return lang;
};

const homeByLang = Object.values(modules).reduce<Record<Lang, HomeContent>>(
	(acc, module) => {
		const lang = parseFilePath(module.file) as Lang;
		acc[lang] = module.frontmatter;
		return acc;
	},
	{} as Record<Lang, HomeContent>
);

export const getHomeByLang = (lang: Lang) => homeByLang[lang];
