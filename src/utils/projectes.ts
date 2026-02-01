export const languages = ["ca", "en"] as const;
export type Lang = (typeof languages)[number];

export type ProjectMetrics = {
	performance: string;
	accessibility: string;
	bestPractices: string;
};

export type ProjectLink = {
	label: string;
	url: string;
};

export type ProjectImage = {
	src: string;
	alt: string;
	caption?: string;
};

export type ProjectFrontmatter = {
	title: string;
	description: string[];
	tags: string[];
	stack: string[];
	metrics: ProjectMetrics;
	links: ProjectLink[];
	github?: string;
	images: {
		thumbnail: ProjectImage;
		hero: ProjectImage;
		gallery: ProjectImage[];
	};
	category?: string;
	year?: string;
	client?: string;
	location?: string;
	duration?: string;
	summary?: string;
};

export type Project = ProjectFrontmatter & {
	slug: string;
	lang: Lang;
};

type ProjectModule = {
	frontmatter: ProjectFrontmatter;
	file: string;
};

const modules = import.meta.glob("../content/projectes/**/*.md", {
	eager: true,
}) as Record<string, ProjectModule>;

const parseFilePath = (file: string) => {
	const normalized = file.replace(/\\/g, "/");
	const parts = normalized.split("/");
	const fileName = parts[parts.length - 1] ?? "";
	const slug = fileName.replace(/\.md$/, "");
	const lang = parts[parts.length - 2] ?? "";
	return { slug, lang };
};

const allProjects: Project[] = Object.values(modules)
	.map((module) => {
		const { slug, lang } = parseFilePath(module.file);
		if (!languages.includes(lang as Lang)) {
			return null;
		}
		return {
			...module.frontmatter,
			slug,
			lang: lang as Lang,
		};
	})
	.filter((project): project is Project => Boolean(project));

export const getProjectsByLang = (lang: Lang) =>
	allProjects
		.filter((project) => project.lang === lang)
		.sort((a, b) => (b.year ?? "").localeCompare(a.year ?? ""));

export const getProjectByLang = (lang: Lang, slug: string) =>
	allProjects.find((project) => project.lang === lang && project.slug === slug);

export const getAllProjects = () => allProjects;
