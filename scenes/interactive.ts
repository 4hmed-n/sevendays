// interactive 3D scene with mouse controls
// click and drag to rotate, scroll to zoom
// pretty basic orbit controls implemented from scratch

import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// create some interesting geometry
const geometry = new THREE.IcosahedronGeometry(1.5, 1);
const material = new THREE.MeshPhongMaterial({
  color: 0x00ffff,
  emissive: 0x004444,
  specular: 0xffffff,
  shininess: 100,
  flatShading: true,
});
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// add wireframe overlay
const wireframe = new THREE.LineSegments(
  new THREE.WireframeGeometry(geometry),
  new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3 })
);
mesh.add(wireframe);

// lights
const ambientLight = new THREE.AmbientLight(0x404040);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 1, 100);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

const pointLight2 = new THREE.PointLight(0xff00ff, 0.8, 100);
pointLight2.position.set(-5, -5, 5);
scene.add(pointLight2);

// mouse interaction
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };
let rotationVelocity = { x: 0, y: 0 };

document.addEventListener('mousedown', () => { isDragging = true; });
document.addEventListener('mouseup', () => { isDragging = false; });
document.addEventListener('mousemove', (e) => {
  if (isDragging) {
    const deltaMove = {
      x: e.offsetX - previousMousePosition.x,
      y: e.offsetY - previousMousePosition.y,
    };

    rotationVelocity.x = deltaMove.y * 0.01;
    rotationVelocity.y = deltaMove.x * 0.01;
  }

  previousMousePosition = { x: e.offsetX, y: e.offsetY };
});

// zoom with scroll
document.addEventListener('wheel', (e) => {
  camera.position.z += e.deltaY * 0.01;
  camera.position.z = Math.max(2, Math.min(10, camera.position.z));
});

let time = 0;
function animate() {
  requestAnimationFrame(animate);
  time += 0.01;

  // apply rotation velocity with damping
  mesh.rotation.x += rotationVelocity.x;
  mesh.rotation.y += rotationVelocity.y;
  rotationVelocity.x *= 0.95;  // damping
  rotationVelocity.y *= 0.95;

  // gentle auto-rotation when not dragging
  if (!isDragging) {
    mesh.rotation.y += 0.002;
    mesh.rotation.x += 0.001;
  }

  // pulsing effect
  const scale = 1 + Math.sin(time * 2) * 0.05;
  mesh.scale.set(scale, scale, scale);

  // color shift
  const hue = (time * 0.1) % 1;
  material.color.setHSL(hue, 1, 0.5);

  renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
