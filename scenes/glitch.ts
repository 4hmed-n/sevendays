// glitch art shader for sevendays
// intentionally breaks the image for cool effects
// based on those datamosh videos

import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: false }); // no antialias for extra glitch
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// create a simple scene to glitch
const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
const knot = new THREE.Mesh(geometry, material);
scene.add(knot);

// glitch shader
const glitchMaterial = new THREE.ShaderMaterial({
  uniforms: {
    time: { value: 0 },
    glitchIntensity: { value: 0.3 },
  },
  vertexShader: `
    uniform float time;
    uniform float glitchIntensity;
    varying vec2 vUv;

    void main() {
      vUv = uv;

      // random vertex displacement
      float glitch = sin(time * 10.0 + position.y * 5.0) * glitchIntensity;
      vec3 pos = position;
      pos.x += glitch * 0.1;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    uniform float time;
    uniform float glitchIntensity;
    varying vec2 vUv;

    void main() {
      // color channel separation
      float r = sin(vUv.x * 10.0 + time) * 0.5 + 0.5;
      float g = sin(vUv.y * 10.0 + time * 1.1) * 0.5 + 0.5;
      float b = sin((vUv.x + vUv.y) * 10.0 + time * 0.9) * 0.5 + 0.5;

      // random scanlines
      float scanline = step(0.98, fract(vUv.y * 100.0 + time));

      vec3 color = vec3(r, g, b) * (1.0 - scanline * 0.5);

      gl_FragColor = vec4(color, 1.0);
    }
  `,
});

const glitchPlane = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), glitchMaterial);
glitchPlane.position.z = -5;
scene.add(glitchPlane);

let time = 0;
let glitchTime = 0;

function animate() {
  requestAnimationFrame(animate);
  time += 0.01;

  // random glitch bursts
  if (Math.random() < 0.02) {
    glitchTime = 0.5;
  }
  glitchTime *= 0.95; // decay

  glitchMaterial.uniforms.time.value = time;
  glitchMaterial.uniforms.glitchIntensity.value = 0.3 + glitchTime;

  knot.rotation.x += 0.01;
  knot.rotation.y += 0.01;

  renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
