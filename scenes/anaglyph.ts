// anaglyph 3D effect - those old red/cyan glasses thing
// kinda retro but still cool looking

import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// create two scenes offset for left/right eye
const leftScene = new THREE.Scene();
const rightScene = new THREE.Scene();

// add some floating cubes
const geometry = new THREE.BoxGeometry(1, 1, 1);

for (let i = 0; i < 20; i++) {
  const material = new THREE.MeshBasicMaterial({
    color: new THREE.Color().setHSL(Math.random(), 1, 0.5),
  });

  const cube = new THREE.Mesh(geometry, material);
  cube.position.x = (Math.random() - 0.5) * 10;
  cube.position.y = (Math.random() - 0.5) * 10;
  cube.position.z = (Math.random() - 0.5) * 10;

  leftScene.add(cube.clone());
  rightScene.add(cube.clone());
}

// render targets for left and right eye
const renderTargetParams = {
  minFilter: THREE.LinearFilter,
  magFilter: THREE.LinearFilter,
  format: THREE.RGBAFormat,
};

const leftRenderTarget = new THREE.WebGLRenderTarget(
  window.innerWidth / 2,
  window.innerHeight,
  renderTargetParams
);

const rightRenderTarget = new THREE.WebGLRenderTarget(
  window.innerWidth / 2,
  window.innerHeight,
  renderTargetParams
);

// shader material for anaglyph effect
const anaglyphMaterial = new THREE.ShaderMaterial({
  uniforms: {
    leftTexture: { value: leftRenderTarget.texture },
    rightTexture: { value: rightRenderTarget.texture },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D leftTexture;
    uniform sampler2D rightTexture;
    varying vec2 vUv;

    void main() {
      vec4 leftColor = texture2D(leftTexture, vUv);
      vec4 rightColor = texture2D(rightTexture, vUv);

      // anaglyph: red from left, cyan from right
      vec3 finalColor = vec3(leftColor.r, rightColor.g, rightColor.b);

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `,
});

const quad = new THREE.Mesh(
  new THREE.PlaneGeometry(2, 2),
  anaglyphMaterial
);
const orthoScene = new THREE.Scene();
orthoScene.add(quad);

const orthoCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

let time = 0;
function animate() {
  requestAnimationFrame(animate);
  time += 0.01;

  // rotate cubes differently for each eye
  leftScene.children.forEach((cube, i) => {
    cube.rotation.x += 0.01 * (i % 2 === 0 ? 1 : -1);
    cube.rotation.y += 0.01;
  });

  rightScene.children.forEach((cube, i) => {
    cube.rotation.x += 0.012 * (i % 2 === 0 ? 1 : -1); // slightly different
    cube.rotation.y += 0.011;
  });

  // render left eye
  renderer.setRenderTarget(leftRenderTarget);
  renderer.render(leftScene, camera);

  // render right eye
  renderer.setRenderTarget(rightRenderTarget);
  renderer.render(rightScene, camera);

  // render anaglyph composite
  renderer.setRenderTarget(null);
  renderer.render(orthoScene, orthoCamera);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
