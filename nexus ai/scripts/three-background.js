/* global THREE */
(function(){
	const canvas = document.getElementById('bg-canvas');
	if (!canvas || !window.THREE) return;

	const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
	function setPixelRatio(reduced){
		const cap = reduced ? 1 : 2;
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, cap));
	}
	setPixelRatio(false);

	const scene = new THREE.Scene();
	const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
	camera.position.set(0, 0, 8);

	// Postprocessing (optional)
	let composer = null;
	let renderPass = null;
	let bloomPass = null;
	const hasPost = Boolean(window.__THREE_POST__);
	if (hasPost) {
		const { EffectComposer, RenderPass, UnrealBloomPass } = window.__THREE_POST__;
		renderPass = new RenderPass(scene, camera);
		bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.8, 0.9, 0.12);
		composer = new EffectComposer(renderer);
		composer.addPass(renderPass);
		composer.addPass(bloomPass);
	}

	const resize = () => {
		const w = window.innerWidth;
		const h = window.innerHeight;
		renderer.setSize(w, h, false);
		camera.aspect = w / h; camera.updateProjectionMatrix();
		if (composer) composer.setSize(w, h);
		if (bloomPass) bloomPass.setSize(w, h);
	};
	resize();
	window.addEventListener('resize', resize);

	window.addEventListener('nexus-motion', (e) => {
		const reduced = Boolean(e.detail && e.detail.reduced);
		setPixelRatio(reduced);
		if (bloomPass) bloomPass.strength = reduced ? 0.45 : 0.8;
	});

	// Gradient fog
	scene.fog = new THREE.FogExp2(0x0a0b10, 0.06);

	// Particles
	const count = 1600;
	const positions = new Float32Array(count * 3);
	for (let i = 0; i < count; i++) {
		const i3 = i * 3;
		positions[i3 + 0] = (Math.random() - 0.5) * 20; // x
		positions[i3 + 1] = (Math.random() - 0.5) * 12; // y
		positions[i3 + 2] = (Math.random() - 0.5) * 16 - 4; // z
	}
	const geometry = new THREE.BufferGeometry();
	geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

	const material = new THREE.PointsMaterial({ size: 0.05, color: 0xaad0ff, transparent: true, opacity: 0.9, depthWrite: false });
	const points = new THREE.Points(geometry, material);
	scene.add(points);


	// Camera path and scroll mapping
	const camCurve = new THREE.CatmullRomCurve3([
		new THREE.Vector3(-3.5,  0.6,  6.0),
		new THREE.Vector3(-1.5,  0.2,  4.0),
		new THREE.Vector3( 0.0,  0.1,  3.2),
		new THREE.Vector3( 1.4, -0.1,  3.8),
		new THREE.Vector3( 2.6,  0.3,  4.8)
	], false, 'catmullrom', 0.3);
	let scrollProgress = 0; // 0..1
	const setProgress = (p) => { scrollProgress = Math.max(0, Math.min(1, p)); };

	// Prefer GSAP ScrollTrigger if present
	if (window.gsap && window.ScrollTrigger) {
		ScrollTrigger.create({
			trigger: document.body,
			start: 'top top',
			end: 'bottom bottom',
			scrub: 0.6,
			onUpdate: (self) => setProgress(self.progress)
		});
	} else {
		const onScroll = () => {
			const max = (document.documentElement.scrollHeight - window.innerHeight) || 1;
			setProgress(window.scrollY / max);
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
	}

	let mouseX = 0, mouseY = 0;
	window.addEventListener('mousemove', (e) => {
		const x = (e.clientX / window.innerWidth) * 2 - 1;
		const y = (e.clientY / window.innerHeight) * 2 - 1;
		mouseX = x; mouseY = y;
	});

	const tmpVec = new THREE.Vector3();
	const tmpAhead = new THREE.Vector3();
	const clock = new THREE.Clock();
	function animate(){
		const t = clock.getElapsedTime();
		points.rotation.y = t * 0.02;
		points.rotation.x = Math.sin(t * 0.1) * 0.02;

		// Camera along path with slight mouse parallax
		camCurve.getPointAt(scrollProgress, tmpVec);
		camCurve.getPointAt(Math.min(0.999, scrollProgress + 0.02), tmpAhead);
		const parallax = 0.3;
		tmpVec.x += mouseX * parallax;
		tmpVec.y += mouseY * parallax * 0.6;
		camera.position.lerp(tmpVec, 0.08);
		camera.lookAt(tmpAhead);

		if (composer) composer.render(); else renderer.render(scene, camera);
		requestAnimationFrame(animate);
	}
	animate();
})();
