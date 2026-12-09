import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a0033);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Folding paper effect
const geometry = new THREE.PlaneGeometry(4, 4, 32, 32);
const material = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide });
const plane = new THREE.Mesh(geometry, material);
scene.add(plane);

const ambient = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambient);
const dir = new THREE.DirectionalLight(0xffffff, 0.8);
dir.position.set(5, 5, 5);
scene.add(dir);

let time = 0;
function animate() {
  requestAnimationFrame(animate);
  time += 0.02;

  const positions = geometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    const fold = Math.sin(x * 2 + time) * 0.3;
    positions.setZ(i, fold);
  }
  positions.needsUpdate = true;
  geometry.computeVertexNormals();

  plane.rotation.y = time * 0.1;
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
