import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 30;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Swarm of particles
const count = 200;
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(count * 3);
const velocities = new Float32Array(count * 3);

for (let i = 0; i < count; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 20;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  velocities[i * 3] = (Math.random() - 0.5) * 0.1;
  velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.1;
  velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
}

geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
const material = new THREE.PointsMaterial({ color: 0xffffff, size: 0.2 });
const particles = new THREE.Points(geometry, material);
scene.add(particles);

function animate() {
  requestAnimationFrame(animate);

  const pos = geometry.attributes.position;
  for (let i = 0; i < count; i++) {
    let x = pos.getX(i) + velocities[i * 3];
    let y = pos.getY(i) + velocities[i * 3 + 1];
    let z = pos.getZ(i) + velocities[i * 3 + 2];

    // Bounce off boundaries
    if (Math.abs(x) > 10) velocities[i * 3] *= -1;
    if (Math.abs(y) > 10) velocities[i * 3 + 1] *= -1;
    if (Math.abs(z) > 10) velocities[i * 3 + 2] *= -1;

    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true;

  particles.rotation.y += 0.001;
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
