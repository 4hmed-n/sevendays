import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Signal waveform
const curve = new THREE.CatmullRomCurve3([]);
const points = [];
for (let i = 0; i < 100; i++) {
  const t = (i / 100) * Math.PI * 4;
  points.push(new THREE.Vector3((i / 100) * 10 - 5, Math.sin(t) * 1, 0));
}
const geometry = new THREE.BufferGeometry().setFromPoints(points);
const material = new THREE.LineBasicMaterial({ color: 0x00ff00 });
const line = new THREE.Line(geometry, material);
scene.add(line);

let time = 0;
function animate() {
  requestAnimationFrame(animate);
  time += 0.05;

  const newPoints = [];
  for (let i = 0; i < 100; i++) {
    const t = (i / 100) * Math.PI * 4 + time;
    newPoints.push(new THREE.Vector3((i / 100) * 10 - 5, Math.sin(t) * 1, 0));
  }
  geometry.setFromPoints(newPoints);

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
