<script lang="ts">
import { onMount, onDestroy } from "svelte";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { MarchingCubes } from "three/examples/jsm/objects/MarchingCubes.js";
import { UltraHDRLoader } from "three/examples/jsm/loaders/UltraHDRLoader.js";
//@ts-ignore
import RAPIER from "@dimforge/rapier3d-compat";
import { getBody, getMouseBall } from "../effects/getBodies.js";

let container: HTMLDivElement;
let animationFrameId: number;
let scene: THREE.Scene;
let renderer: THREE.WebGLRenderer;
let world: any;

onMount(async () => {
if (!container) return;

const w = container.clientWidth;
const h = container.clientHeight;

// Scene setup
scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
scene.backgroundBlurriness = 0.5;

// Camera
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
camera.position.z = 5;

// Renderer
renderer = new THREE.WebGLRenderer({
antialias: true,
alpha: true,
premultipliedAlpha: true
});
renderer.setSize(w, h);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setClearColor(0x000000, 0);
container.appendChild(renderer.domElement);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.03;
controls.enableZoom = false;
controls.enablePan = false;
controls.autoRotate = true;
controls.autoRotateSpeed = 2;

// HDR Environment
const hdrLoader = new UltraHDRLoader();
hdrLoader.load("../studio_garden_4k.jpg", (hdr: THREE.Texture) => {
hdr.mapping = THREE.EquirectangularReflectionMapping;
scene.environment = hdr;
});

// RAPIER Physics
await RAPIER.init();
const gravity = { x: 0.0, y: 0, z: 0.0 };
world = new RAPIER.World(gravity);

// Bodies
const numBodies = 40;
const bodies: any[] = [];
for (let i = 0; i < numBodies; i++) {
const body = getBody(RAPIER, world);
bodies.push(body);
}

const mouseBall = getMouseBall(RAPIER, world);
scene.add(mouseBall.mesh);

// ✅ MATERIALE OTTIMIZZATO PER L'ACQUA
const metaMat = new THREE.MeshPhysicalMaterial({
  vertexColors: true,
  transmission: 0.9,  // leggermente più trasparente
  ior: 1.33,          // indice di rifrazione dell'acqua
  thickness: 2.0,
  roughness: 0.1,
  metalness: 0.0,
  transparent: true,
  opacity: 0.9,
  alphaTest: 0.2,
  emissiveIntensity: 0.08
});

const metaballs = new MarchingCubes(96, metaMat, true, true, 90000);
metaballs.scale.setScalar(5);
metaballs.isolation = 1000;
let hue = 0;
metaballs.userData = {
  update() {
    metaballs.reset();

    const strength = 0.5;
    const subtract = 10;

    // variazione lenta di tonalità (onde di luce)
    hue = (hue + 0.0015) % 1;

    // colore base: blu acqua → ciano
    const baseColor = new THREE.Color().setHSL(0.55 + 0.05 * Math.sin(hue * Math.PI * 2), 0.8, 0.5);

    bodies.forEach((b: any, i: number) => {
      const { x, y, z } = b.update();

      // sfumature leggere e ondulanti
      const phase = Math.sin(hue * 2 + i * 0.2) * 0.1;
      const localColor = baseColor.clone().offsetHSL(phase, 0, 0);

      metaballs.addBall(x, y, z, strength, subtract, localColor);
    });

    metaballs.update();
  }
};

scene.add(metaballs);

// ✅ ILLUMINAZIONE STRATEGICA

// 1. Luce frontale forte (rimbalza sulla sfera)
const frontLight = new THREE.PointLight(0xffffff, 1.5, 50);
frontLight.position.set(3, 2, 3);
scene.add(frontLight);

// 2. Luce laterale ciano (effetto acqua)
const sideLight = new THREE.PointLight(0x00d9ff, 1.2, 50);
sideLight.position.set(-4, 1, 2);
scene.add(sideLight);

// 3. Controluce blu (rim lighting)
const backLight = new THREE.PointLight(0x0055ff, 1.0, 50);
backLight.position.set(0, -2, -3);
scene.add(backLight);

// 4. Luce superiore per volumi
const topLight = new THREE.PointLight(0xffffff, 0.8, 50);
topLight.position.set(0, 4, 0);
scene.add(topLight);

// 5. HemisphereLight ambientale (aumentata)
const hemiLight = new THREE.HemisphereLight(0x00bbff, 0xaa00ff, 0.9); 
scene.add(hemiLight);

// Mouse interaction
const raycaster = new THREE.Raycaster();
const pointerPos = new THREE.Vector2(0, 0);
const mousePos = new THREE.Vector3(0, 0, 0);

const mousePlaneGeo = new THREE.PlaneGeometry(48, 48, 48, 48);
const mousePlaneMat = new THREE.MeshBasicMaterial({
wireframe: true,
color: 0x00ff00,
transparent: true,
opacity: 0.0
});
const mousePlane = new THREE.Mesh(mousePlaneGeo, mousePlaneMat);
mousePlane.position.set(0, 0, 0.2);
scene.add(mousePlane);

window.addEventListener("mousemove", (evt: MouseEvent) => {
pointerPos.set(
(evt.clientX / window.innerWidth) * 2 - 1,
-(evt.clientY / window.innerHeight) * 2 + 1
);
});

let cameraDirection = new THREE.Vector3();
function handleRaycast() {
camera.getWorldDirection(cameraDirection);
cameraDirection.multiplyScalar(-1);
mousePlane.lookAt(cameraDirection);

raycaster.setFromCamera(pointerPos, camera);
const intersects = raycaster.intersectObjects([mousePlane], false);
if (intersects.length > 0) {
mousePos.copy(intersects[0].point);
}
}

// Animation loop
function animate() {
animationFrameId = requestAnimationFrame(animate);
world.step();
handleRaycast();
mouseBall.update(mousePos);
controls.update();
bodies.forEach((b: any) => b.update());
metaballs.userData.update();
renderer.render(scene, camera);
}
animate();

// Resize handler
function onResize() {
const newW = container.clientWidth;
const newH = container.clientHeight;
camera.aspect = newW / newH;
camera.updateProjectionMatrix();
renderer.setSize(newW, newH);
}
window.addEventListener("resize", onResize);

// Cleanup
return () => {
window.removeEventListener("resize", onResize);
cancelAnimationFrame(animationFrameId);
if (container && renderer.domElement) {
container.removeChild(renderer.domElement);
}
renderer.dispose();
metaballs.geometry.dispose();
metaMat.dispose();
};
});

onDestroy(() => {
if (renderer) {
renderer.dispose();
}
});
</script>

<div bind:this={container} class="water-sphere-container"></div>

<style>
.water-sphere-container {
width: 100%;
height: 100%;
position: relative;
}

:global(.water-sphere-container canvas) {
display: block;
width: 100% !important;
height: 90% !important;
}
</style>