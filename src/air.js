import * as THREE from 'three/webgpu';

// The air. amb is its colour where no sun reaches it; sun is what the sun adds to it, most of all looking
// towards the sun. The sky ends in it at the horizon and the haze fades the city into it.
// (the shaders' side of this is airPhaseN and airColN in kit.js)
export const AIR = { amb: new THREE.Color().setRGB(0.36, 0.46, 0.63), sun: new THREE.Color().setRGB(0.47, 0.46, 0.42) };
export const airPhase = (c) => 0.12 + 0.064 / Math.pow(1.36 - 1.2 * c, 1.5);
// The air seen side on to the sun.
export const HAZE = AIR.amb.clone().add(AIR.sun.clone().multiplyScalar(airPhase(0)));
