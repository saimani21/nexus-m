// Smooth anchor scroll
(function(){
	const internal = document.querySelectorAll('a[href^="#"]');
	for (const link of internal) {
		link.addEventListener('click', (e) => {
			const targetId = link.getAttribute('href');
			if (!targetId || targetId === '#') return;
			const el = document.querySelector(targetId);
			if (!el) return;
			e.preventDefault();
			window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 64, behavior: 'smooth' });
		});
	}
})();

// Footer year
(function(){
	const y = document.getElementById('year');
	if (y) y.textContent = String(new Date().getFullYear());
})();

// Header shadow on scroll
(function(){
	const header = document.querySelector('.site-header');
	if (!header) return;
	const onScroll = () => {
		if (window.scrollY > 8) header.classList.add('scrolled'); else header.classList.remove('scrolled');
	};
	onScroll();
	window.addEventListener('scroll', onScroll, { passive: true });
})();

// Mobile menu toggle
(function(){
	const btn = document.querySelector('.menu-toggle');
	const drawer = document.getElementById('nav-drawer');
	if (!btn || !drawer) return;
	const setOpen = (open) => {
		drawer.classList.toggle('open', open);
		btn.setAttribute('aria-expanded', String(open));
		document.body.style.overflow = open ? 'hidden' : '';
	};
	btn.addEventListener('click', () => setOpen(!drawer.classList.contains('open')));
	drawer.addEventListener('click', (e) => {
		if (e.target === drawer) setOpen(false);
	});
	drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
})();

// Reduced motion toggle
(function(){
	const btn = document.getElementById('toggle-motion');
	if (!btn) return;
	const prefMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
	const getStored = () => localStorage.getItem('nexus.motion') || '';
	const setStored = (v) => localStorage.setItem('nexus.motion', v);
	const isReduced = () => (getStored() === 'reduced') || prefMedia.matches;
	const apply = () => {
		const reduced = isReduced();
		btn.setAttribute('aria-pressed', String(reduced));
		btn.textContent = reduced ? 'Enable motion' : 'Reduce motion';
		window.dispatchEvent(new CustomEvent('nexus-motion', { detail: { reduced } }));
	};
	btn.addEventListener('click', () => {
		const reduced = !isReduced();
		setStored(reduced ? 'reduced' : 'full');
		apply();
	});
	prefMedia.addEventListener('change', apply);
	apply();
})();

// GSAP animations
window.addEventListener('load', () => {
	if (window.gsap) {
		gsap.registerPlugin(ScrollTrigger);

		// Fade + up for sections
		const sections = gsap.utils.toArray('.section');
		sections.forEach((sec) => {
			gsap.from(sec, {
				opacity: 0,
				y: 40,
				duration: 0.8,
				ease: 'power2.out',
				scrollTrigger: { trigger: sec, start: 'top 80%' }
			});
		});

		// Parallax for elements with data-parallax
		const parallaxEls = gsap.utils.toArray('[data-parallax]');
		parallaxEls.forEach((el) => {
			const speed = parseFloat(el.getAttribute('data-speed') || '0.2');
			gsap.to(el, {
				yPercent: speed * -40,
				ease: 'none',
				scrollTrigger: {
					trigger: el.closest('.section') || el,
					start: 'top bottom',
					end: 'bottom top',
					scrub: true
				}
			});
		});

		// Node entrance + float
		const nodes = gsap.utils.toArray('.panel-grid .node');
		gsap.from(nodes, {
			opacity: 0,
			y: 30,
			scale: 0.98,
			stagger: 0.08,
			duration: 0.6,
			ease: 'power2.out',
			scrollTrigger: { trigger: '.hero', start: 'top 60%' }
		});
		nodes.forEach((node, i) => {
			gsap.to(node, { y: '+=6', duration: 2.4 + i * 0.1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
		});

		// Soft glow pulse on nodes
		gsap.to('.panel-grid .node', { boxShadow: '0 6px 20px rgba(0,0,0,.35), 0 0 30px rgba(110,168,255,.3)', repeat: -1, yoyo: true, duration: 2.6, ease: 'sine.inOut' });
	}
});
