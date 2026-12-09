import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x001133);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Hologram effect with custom shader
const geometry = new THREE.CylinderGeometry(1, 1, 3, 32);
const material = new THREE.ShaderMaterial({
  uniforms: {
    time: { value: 0 },
    color: { value: new THREE.Color(0x00ffff) },
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vPosition;
    void main() {
      vUv = uv;
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float time;
    uniform vec3 color;
    varying vec2 vUv;
    varying vec3 vPosition;

    void main() {
      // Scan lines
      float scanline = sin(vPosition.y * 20.0 + time * 5.0) * 0.5 + 0.5;

      // Flicker
      float flicker = sin(time * 15.0) * 0.1 + 0.9;

      // Edge glow
      float edge = 1.0 - abs(vUv.x - 0.5) * 2.0;
      edge = pow(edge, 2.0);

      vec3 finalColor = color * (scanline * 0.5 + 0.5) * flicker;
      float alpha = edge * 0.8;

      gl_FragColor = vec4(finalColor, alpha);
    }
  `,
  transparent: true,
  side: THREE.DoubleSide,
});

const hologram = new THREE.Mesh(geometry, material);
scene.add(hologram);

let time = 0;
function animate() {
  requestAnimationFrame(animate);
  time += 0.016;

  material.uniforms.time.value = time;
  hologram.rotation.y += 0.01;

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
