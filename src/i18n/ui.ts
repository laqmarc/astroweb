import type { Lang } from "../utils/projectes";

export const navLabels: Record<Lang, { home: string; projects: string; contact: string }> = {
	ca: {
		home: "Inici",
		projects: "Projectes",
		contact: "Contacte",
	},
	en: {
		home: "Home",
		projects: "Projects",
		contact: "Contact",
	},
};

export const projectListCopy: Record<
	Lang,
	{
		pageTitle: string;
		pageLead: string;
		introTitle: string;
		introNote: string;
		ctaPrefix: string;
	}
> = {
	ca: {
		pageTitle: "Projectes",
		pageLead:
			"Seleccio dels projectes personals.",
		introTitle: "Idees portades a la realitat, del cervell al codi.",
		introNote: "Fes clic a cada targeta per expandir-la.",
		ctaPrefix: "Veure",
	},
	en: {
		pageTitle: "Projects",
		pageLead:
		"Selected personal projects.",
		introTitle: "Ideas brought to reality, from brain to code.",
		introNote: "Click each card to expand it.",
		ctaPrefix: "View",
	},
};

export const projectDetailCopy: Record<
	Lang,
	{
		titleSuffix: string;
		descriptionLabel: string;
		tagsLabel: string;
		stackLabel: string;
		metricsLabel: string;
		metricPerformance: string;
		metricAccessibility: string;
		metricBestPractices: string;
		linkLabel: string;
		galleryEyebrow: string;
		galleryTitle: string;
	}
> = {
	ca: {
		titleSuffix: "Projecte",
		descriptionLabel: "El projecte",
		tagsLabel: "Tags",
		stackLabel: "Stack",
		metricsLabel: "Metriques",
		metricPerformance: "Performance",
		metricAccessibility: "Accessibilitat",
		metricBestPractices: "Best Practices",
		linkLabel: "Veure projecte",
		galleryEyebrow: "Galeria",
		galleryTitle: "Imatges del projecte",
	},
	en: {
		titleSuffix: "Project",
		descriptionLabel: "Description",
		tagsLabel: "Tags",
		stackLabel: "Stack",
		metricsLabel: "Metrics",
		metricPerformance: "Performance",
		metricAccessibility: "Accessibility",
		metricBestPractices: "Best Practices",
		linkLabel: "View project",
		galleryEyebrow: "Gallery",
		galleryTitle: "Project images",
	},
};
