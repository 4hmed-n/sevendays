import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a0000);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Ember particles
const count = 100;
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(count * 3);
const velocities = new Float32Array(count * 3);

for (let i = 0; i < count; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 4;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 4;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
  velocities[i * 3] = 0;
  velocities[i * 3 + 1] = Math.random() * 0.02 + 0.01;
  velocities[i * 3 + 2] = 0;
}

geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
const material = new THREE.PointsMaterial({ color: 0xff6600, size: 0.1, transparent: true, opacity: 0.8 });
const particles = new THREE.Points(geometry, material);
scene.add(particles);

function animate() {
  requestAnimationFrame(animate);

  const pos = geometry.attributes.position;
  for (let i = 0; i < count; i++) {
    let y = pos.getY(i) + velocities[i * 3 + 1];
    if (y > 2) y = -2;
    pos.setY(i, y);
  }
  pos.needsUpdate = true;

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
