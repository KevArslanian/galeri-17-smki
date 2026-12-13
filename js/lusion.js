/*! Adapted from WebGL-Scroll-Sync, Copyright (c) 2025 Lusion Ltd, MIT. See vendor/WebGL-Scroll-Sync/LICENSE */
import * as THREE from 'three'
const vertexShader="uniform vec2 u_resolution;\nuniform vec2 u_scrollOffset;\nuniform vec2 u_domXY;\nuniform vec2 u_domWH;\nvarying vec2 v_uv;\n\nvoid main() {\n    vec2 pixelXY = u_domXY - u_scrollOffset + u_domWH * 0.5;\n    pixelXY.y = u_resolution.y - pixelXY.y;\n    pixelXY += position.xy * u_domWH;\n    vec2 xy = pixelXY / u_resolution * 2. - 1.;\n    v_uv = uv;\n    gl_Position = vec4(xy, 0., 1.0);\n}\n"
const fragmentShader="uniform sampler2D u_texture;\nuniform vec4 u_rands;\nuniform float u_strength;\nuniform float u_time;\nuniform float u_id;\n\nvarying vec2 v_uv;\n\n#define NUM_SAMPLES 5\n\n// hash function by Dave_Hoskins from https://www.shadertoy.com/view/4djSRW\nvec4 hash43(vec3 p) {\n\tvec4 p4 = fract(vec4(p.xyzx)  * vec4(.1031, .1030, .0973, .1099));\n    p4 += dot(p4, p4.wzxy+33.33);\n    return fract((p4.xxyz+p4.yzzw)*p4.zywx);\n}\n\nvoid main() {\n\n    // get some white noise\n    vec4 noises = hash43(vec3(gl_FragCoord.xy, u_id));\n\n    // get lazy random glitchy uv offset\n    vec4 rands = hash43(vec3(floor(sin(v_uv.x * 2. + u_rands.x * 6.283) * mix(3., 40., u_rands.y)) * 30., u_id, u_rands.z));\n    vec2 uvOffset = vec2(0., (rands.x - .5) * 0.5 * (rands.y > .7 ? 1. : 0.)) / float(NUM_SAMPLES) * (u_strength * 0.135);\n\n    vec2 uv = v_uv + noises.xy * uvOffset;\n    vec3 color = vec3(0.);\n\n    // accumulate samples\n    for (int i = 0; i < NUM_SAMPLES; i++) {\n        color += texture2D(u_texture, uv).rgb;\n        uv += uvOffset;\n    }\n\n    // normalize and apply strength\n    color /= float(NUM_SAMPLES);\n    gl_FragColor = vec4(color * (1. + u_strength * 0.22), 1.);\n}\n"
export function atlas(domWrapper,canvas){
let observer,frame,stopped=false;
// Three.js core objects
let scene;
let camera;
let renderer;
let geometry;

// State variables
let time = 0;
let padding = 0;
let isNoFix = false;
let isFixedWithPadding = true;
let viewportWidth;
let viewportHeight;
let prevScrollY = 0;
let strength = 0;

// Environment variables
const dpr = Math.min(window.devicePixelRatio,1.35);
let colorBackground;

// Uniform variables for shaders
const resolution = new THREE.Vector2(1, 1);
const scrollOffset = new THREE.Vector2(0, 0);
const sharedUniforms = {
	u_resolution: { value: resolution },
	u_scrollOffset: { value: scrollOffset },
	u_time: { value: 0 },
	u_strength: { value: 0 },
};

// Items tracking
const itemList = [];

/**
 * Initialize the application
 */
function init() {
	colorBackground = getComputedStyle(document.documentElement).getPropertyValue('--color-background');

	// Set up Three.js scene
	setupThreeJS();

	// Create meshes for all images
	createImageMeshes();

	// Set up event listeners
	setupEventListeners();onResize();

	// Initialize state
	time = performance.now() / 1000;
	prevScrollY = window.scrollY;

	// Start animation loop
	animate();

	
}

/**
 * Set up Three.js scene, camera and renderer
 */
function setupThreeJS() {
	
	scene = new THREE.Scene();
	camera = new THREE.Camera();
	renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
	renderer.setSize(window.innerWidth, window.innerHeight);
	renderer.setClearColor(0,0);
	geometry = new THREE.PlaneGeometry(1, 1, 1, 1);
}

/**
 * Create meshes for all image containers
 */
function createImageMeshes() {
	const domImageContainerList = domWrapper.querySelectorAll('.image');
	const textureLoader = new THREE.TextureLoader();

	for (let i = 0; i < domImageContainerList.length; i++) {
		const domContainer = domImageContainerList[i];
		const mesh = new THREE.Mesh(
			geometry,
			new THREE.ShaderMaterial({
				uniforms: {
					u_texture: { value: textureLoader.load(domContainer.dataset.src,()=>{domContainer.dataset.loaded="1";wake()}) },
					u_domXY: { value: new THREE.Vector2(0, 0) },
					u_domWH: { value: new THREE.Vector2(1, 1) },
					u_resolution: sharedUniforms.u_resolution,
					u_scrollOffset: sharedUniforms.u_scrollOffset,
					u_time: sharedUniforms.u_time,
					u_strength: sharedUniforms.u_strength,
					u_rands: { value: new THREE.Vector4(0, 0, 0, 0) },
					u_id: { value: i },
				},
				vertexShader,
				fragmentShader,
				side: THREE.DoubleSide,
			}),
		);

		itemList.push({
			domContainer,
			mesh,
			width: 1,
			height: 1,
			x: 0,
			top: 0,
		});

		scene.add(mesh);
		mesh.frustumCulled = false;
	}
}

/**
 * Set up all event listeners
 */

function setupEventListeners(){
 observer=new ResizeObserver(onResize);observer.observe(domWrapper)
 window.addEventListener("resize",onResize)
 window.addEventListener("scroll",wake,{passive:true})
}
function wake(){if(!frame&&!stopped)frame=requestAnimationFrame(animate)}
function onResize() {
	padding = isFixedWithPadding && !isNoFix ? 0.25 : 0;

	viewportWidth = domWrapper.clientWidth;
	viewportHeight = window.innerHeight;

	const canvasHeight = viewportHeight * (1 + padding * 2);

	resolution.set(viewportWidth, canvasHeight);

	renderer.setSize(viewportWidth * dpr, canvasHeight * dpr);
	canvas.style.width = `${viewportWidth}px`;
	canvas.style.height = `${canvasHeight}px`;

	scrollOffset.set(window.scrollX, window.scrollY);

	updateItemPositions(); wake();
}

/**
 * Update item positions and dimensions
 */
function updateItemPositions() {
	for (let i = 0; i < itemList.length; i++) {
		const item = itemList[i];
		const rect = item.domContainer.getBoundingClientRect();

		item.width = rect.width;
		item.height = rect.height;
		item.x = rect.left + scrollOffset.x;
		item.y = rect.top + scrollOffset.y;

		item.mesh.material.uniforms.u_domWH.value.set(item.width, item.height);
	}
}

/**
 * Animation loop
 */
function animate() {
	frame=0; if(stopped)return;

	const scrollY = window.scrollY;
	const scrollDelta = scrollY - prevScrollY;

	// Calculate time delta
	const newTime = performance.now() / 1000;
	const dt = newTime - time;
	time = newTime;

	// Update animation strength based on scroll speed
	updateStrength(scrollDelta, dt);

	// Update uniform values
	updateUniforms(dt, scrollY);

	// Position canvas based on scroll
	updateCanvasPosition();

	// Update and optimize mesh visibility
	updateMeshes(dt);

	// Render the scene
	canvas.style.opacity=strength>.004?'1':'0';renderer.render(scene, camera);

	prevScrollY = scrollY;if(strength>.002)wake();
}

/**
 * Update animation strength based on scroll speed
 */
function updateStrength(scrollDelta, dt) {
	const targetStrength = (Math.abs(scrollDelta) * 10) / viewportHeight;

	strength *= Math.exp(-dt * 10);if(matchMedia("(prefers-reduced-motion: reduce)").matches){strength=0;return;}
	strength += Math.min(targetStrength, 5);
}

/**
 * Update uniform values for shaders
 */
function updateUniforms(dt, scrollY) {
	sharedUniforms.u_time.value += dt;
	sharedUniforms.u_strength.value = Math.min(1, strength);
	scrollOffset.set(window.scrollX, scrollY - viewportHeight * padding);
}

/**
 * Update canvas position based on settings
 */
function updateCanvasPosition() {
	if (!isNoFix) {
		canvas.style.transform = `translate(${scrollOffset.x}px, ${scrollOffset.y}px)`;
	} else {
		canvas.style.transform = `translateZ(0)`;
	}
}

/**
 * Update meshes and optimize visibility
 */
function updateMeshes(dt) {
	const canvasTop = scrollOffset.y;
	const canvasBottom = canvasTop + resolution.y;

	for (let i = 0; i < itemList.length; i++) {
		const item = itemList[i];

		// Update position
		item.mesh.material.uniforms.u_domXY.value.set(item.x, item.y);

		// Randomly update random values
		if (Math.random() > Math.exp(-dt * 25 * (1 + strength))) {
			item.mesh.material.uniforms.u_rands.value = new THREE.Vector4(Math.random(), Math.random(), Math.random(), Math.random());
		}

		// Optimize by hiding items that are not visible
		item.mesh.visible = item.domContainer.dataset.loaded==="1" && item.y < canvasBottom && item.y + item.height > canvasTop;
	}
}


try{init()}catch{canvas.hidden=true}
return ()=>{stopped=true;observer?.disconnect();window.removeEventListener("scroll",wake);window.removeEventListener("resize",onResize);cancelAnimationFrame(frame);for(const i of itemList){i.mesh.material.uniforms.u_texture.value.dispose();i.mesh.material.dispose()}geometry?.dispose();renderer?.dispose();renderer?.forceContextLoss()}
}
