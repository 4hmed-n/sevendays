import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a1a);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Marble effect with custom shader
const geometry = new THREE.SphereGeometry(2, 64, 64);
const material = new THREE.ShaderMaterial({
  uniforms: {
    time: { value: 0 },
  },
  vertexShader: `
    varying vec3 vPosition;
    varying vec3 vNormal;
    void main() {
      vPosition = position;
      vNormal = normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float time;
    varying vec3 vPosition;
    varying vec3 vNormal;

    // Simplex noise function (simplified)
    float noise(vec3 p) {
      return sin(p.x * 10.0) * sin(p.y * 10.0) * sin(p.z * 10.0);
    }

    void main() {
      vec3 pos = vPosition + time * 0.1;

      // Marble pattern
      float n = noise(pos * 2.0);
      n += noise(pos * 4.0) * 0.5;
      n += noise(pos * 8.0) * 0.25;

      // Color based on noise
      vec3 color1 = vec3(0.9, 0.9, 0.9);  // White
      vec3 color2 = vec3(0.3, 0.3, 0.35); // Gray-blue

      vec3 finalColor = mix(color1, color2, n * 0.5 + 0.5);

      // Simple lighting
      vec3 lightDir = normalize(vec3(1.0, 1.0, 1.0));
      float diff = max(dot(vNormal, lightDir), 0.0);
      finalColor *= (diff * 0.7 + 0.3);

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `,
});

const sphere = new THREE.Mesh(geometry, material);
scene.add(sphere);

// Lights
const ambient = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambient);
const dir = new THREE.DirectionalLight(0xffffff, 0.8);
dir.position.set(5, 5, 5);
scene.add(dir);

let time = 0;
function animate() {
  requestAnimationFrame(animate);
  time += 0.01;

  material.uniforms.time.value = time;
  sphere.rotation.y += 0.005;

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
