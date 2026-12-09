// audio reactive visualization
// uses microphone input to drive visuals
// requires user permission for mic access

import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 30;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// create particle system
const particleCount = 1000;
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);
const sizes = new Float32Array(particleCount);

for (let i = 0; i < particleCount; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 50;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
  sizes[i] = Math.random() * 2;
}

geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

const material = new THREE.PointsMaterial({
  color: 0x00ffff,
  size: 0.5,
  transparent: true,
  opacity: 0.8,
});

const particles = new THREE.Points(geometry, material);
scene.add(particles);

// audio setup
let audioContext: AudioContext | null = null;
let analyser: AnalyserNode | null = null;
let dataArray: Uint8Array | null = null;

async function setupAudio() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioContext = new AudioContext();
    const source = audioContext.createMediaStreamSource(stream);
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    dataArray = new Uint8Array(analyser.frequencyBinCount);
  } catch (err) {
    console.error('Microphone access denied:', err);
  }
}

// request mic access on click
document.addEventListener('click', () => {
  if (!audioContext) setupAudio();
});

let time = 0;
function animate() {
  requestAnimationFrame(animate);
  time += 0.01;

  // get audio data
  let averageFrequency = 0;
  if (analyser && dataArray) {
    analyser.getByteFrequencyData(dataArray);
    averageFrequency = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
  }

  // normalize to 0-1
  const audioLevel = averageFrequency / 255;

  // update particles based on audio
  const positions = geometry.attributes.position.array as Float32Array;
  const sizes = geometry.attributes.size.array as Float32Array;

  for (let i = 0; i < particleCount; i++) {
    // move particles based on audio
    positions[i * 3 + 1] += Math.sin(time + i) * audioLevel * 0.5;

    // pulse size with audio
    sizes[i] = (0.5 + audioLevel * 2) * (0.5 + Math.sin(time * 2 + i) * 0.5);

    // wrap around
    if (positions[i * 3 + 1] > 25) positions[i * 3 + 1] = -25;
  }

  geometry.attributes.position.needsUpdate = true;
  geometry.attributes.size.needsUpdate = true;

  // rotate entire system
  particles.rotation.y += 0.001 + audioLevel * 0.01;
  particles.rotation.x += 0.0005;

  // change color based on audio level
  const hue = (time * 0.1 + audioLevel * 0.5) % 1;
  material.color.setHSL(hue, 1, 0.5);

  renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
