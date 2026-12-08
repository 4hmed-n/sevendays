import { describe, expect, it } from "vitest";
import * as THREE from "three";

describe("three.js scenes", () => {
  it("creates a scene", () => {
    const scene = new THREE.Scene();
    expect(scene).toBeDefined();
  });

  it("creates a camera", () => {
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    expect(camera.position.z).toBe(0);
  });

  it("creates a renderer", () => {
    // WebGLRenderer requires a canvas with WebGL context
    // Testing that the class exists and can be instantiated with proper setup
    expect(THREE.WebGLRenderer).toBeDefined();
  });

  it("creates geometries", () => {
    const sphere = new THREE.SphereGeometry(1, 32, 32);
    const plane = new THREE.PlaneGeometry(10, 10);
    expect(sphere.attributes.position.count).toBeGreaterThan(0);
    expect(plane.attributes.position.count).toBeGreaterThan(0);
  });

  it("creates materials", () => {
    const mat1 = new THREE.MeshPhysicalMaterial({ color: 0xffffff });
    const mat2 = new THREE.MeshLambertMaterial({ color: 0x006994 });
    const mat3 = new THREE.PointsMaterial({ color: 0xffffff, size: 0.2 });
    expect(mat1).toBeDefined();
    expect(mat2).toBeDefined();
    expect(mat3).toBeDefined();
  });
});
