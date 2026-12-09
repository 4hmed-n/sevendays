import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000011);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Orbiting spheres
const spheres: Array<{ mesh: THREE.Mesh; angle: number; radius: number; speed: number }> = [];
for (let i = 0; i < 5; i++) {
  const geo = new THREE.SphereGeometry(0.2, 16, 16);
  const mat = new THREE.MeshLambertMaterial({ color: new THREE.Color().setHSL(i / 5, 1, 0.5) });
  const sphere = new THREE.Mesh(geo, mat);
  spheres.push({ mesh: sphere, angle: (i / 5) * Math.PI * 2, radius: 2 + i * 0.3, speed: 0.5 + i * 0.1 });
  scene.add(sphere);
}

// Center sun
const sunGeo = new THREE.SphereGeometry(0.5, 32, 32);
const sunMat = new THREE.MeshBasicMaterial({ color: 0xffdd00 });
const sun = new THREE.Mesh(sunGeo, sunMat);
scene.add(sun);

// Lights
const ambient = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambient);
const point = new THREE.PointLight(0xffffff, 1);
point.position.set(0, 0, 0);
scene.add(point);

let time = 0;
function animate() {
  requestAnimationFrame(animate);
  time += 0.01;

  for (const s of spheres) {
    s.angle += s.speed * 0.01;
    s.mesh.position.x = Math.cos(s.angle) * s.radius;
    s.mesh.position.z = Math.sin(s.angle) * s.radius;
    s.mesh.position.y = Math.sin(s.angle * 2) * 0.3;
  }

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
