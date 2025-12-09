import * as THREE from 'three';

// Three.js setup
export let Renderer;
export let Scene;
export let Camera;

document.addEventListener("DOMContentLoaded", () => {
  // Create renderer
  Renderer = new THREE.WebGLRenderer({ antialias: true });
  Renderer.setSize(window.innerWidth, window.innerHeight);
  Renderer.setClearColor(0x000000);
  document.body.appendChild(Renderer.domElement);

  // Create scene
  Scene = new THREE.Scene();

  // Create camera (perspective for 3D look)
  Camera = new THREE.PerspectiveCamera(
    75, // FOV
    window.innerWidth / window.innerHeight, // aspect ratio
    0.1, // near clipping plane
    1000 // far clipping plane
  );
  Camera.position.z = 20;

  // Add ambient light
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  Scene.add(ambientLight);

  // Add directional light
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
  directionalLight.position.set(10, 10, 10);
  Scene.add(directionalLight);
});

window.addEventListener("resize", () => {
  if (Camera && Renderer) {
    Camera.aspect = window.innerWidth / window.innerHeight;
    Camera.updateProjectionMatrix();
    Renderer.setSize(window.innerWidth, window.innerHeight);
  }
});

export function HideCanvas() {
  if (Renderer) {
    Renderer.domElement.style.display = "none";
  }
}

export function ShowCanvas() {
  if (Renderer) {
    Renderer.domElement.style.display = "block";
  }
}