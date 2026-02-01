const initParticles = () => {
	if (!window.particlesJS) {
		return false;
	}

	window.particlesJS("particles-js", {
		particles: {
			number: { value: 200, density: { enable: true, value_area: 900 } },
			color: { value: ["#d16645", "#2b6f6b", "#f2c94c", "#1d1e1b"] },
			shape: { type: "circle" },
			opacity: { value: 0.6, random: true },
			size: { value: 3.8, random: true },
			line_linked: {
				enable: true,
				distance: 150,
				color: "#ffffff",
				opacity: 0.35,
				width: 1,
			},
			move: {
				enable: true,
				speed: 3.5,
				direction: "none",
				random: true,
				out_mode: "out",
			},
		},
		interactivity: {
			detect_on: "canvas",
			events: {
				onhover: { enable: true, mode: ["grab", "repulse", "bubble"] },
				onclick: { enable: true, mode: ["push", "bubble"] },
				resize: true,
			},
			modes: {
				grab: { distance: 60, line_linked: { opacity: 0.6 } },
				repulse: { distance: 100, duration: 0.7 },
				bubble: { distance: 100, size: 3, duration: 0.9, opacity: 0.8, speed: 3 },
				push: { particles_nb: 4 },
			},
		},
		retina_detect: true,
	});

	return true;
};

const tryInit = (attempt = 0) => {
	if (initParticles()) {
		return;
	}
	if (attempt < 20) {
		setTimeout(() => tryInit(attempt + 1), 120);
	}
};

if (document.readyState === "complete") {
	tryInit();
} else {
	window.addEventListener("load", () => tryInit());
}
