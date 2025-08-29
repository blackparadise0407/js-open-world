// import {
//   AmbientLight,
//   Clock,
//   DirectionalLight,
//   Mesh,
//   MeshStandardMaterial,
//   PerspectiveCamera,
//   PointLight,
//   Scene,
//   WebGLRenderer,
// } from "three";
// import * as CANNON from "cannon-es";

import "./style.css";

import { App } from "./app";

// import { GLTFLoader, OrbitControls } from "three/examples/jsm/Addons.js";
// import CannonDebugger from "cannon-es-debugger";

// function main() {
//   const renderer = new WebGLRenderer();

//   document.body.appendChild(renderer.domElement);

//   console.log("Initialized");

//   const scene = new Scene();
//   const camera = new PerspectiveCamera(
//     75,
//     window.innerWidth / window.innerHeight,
//     0.1,
//     1000
//   );

//   const controls = new OrbitControls(camera, renderer.domElement);
//   controls.enableDamping = true; // smooth movement

//   window.addEventListener("resize", onWindowResize, false);

//   function onWindowResize() {
//     camera.aspect = window.innerWidth / window.innerHeight;
//     camera.updateProjectionMatrix();

//     renderer.setSize(window.innerWidth, window.innerHeight);
//   }
//   onWindowResize();

//   const ambientLight = new AmbientLight(0xffffff, 0.3);
//   scene.add(ambientLight);

//   const keyLight = new DirectionalLight(0xffffff, 1.5);
//   keyLight.position.set(5, 5, 5);
//   scene.add(keyLight);

//   const fillLight = new DirectionalLight(0xffffff, 0.7);
//   fillLight.position.set(-5, 2, 5);
//   scene.add(fillLight);

//   const rimLight = new DirectionalLight(0xffffff, 1);
//   rimLight.position.set(0, 5, -5);
//   scene.add(rimLight);
//   camera.position.z = 5;
//   camera.position.y = 5;

//   const world = new CANNON.World({
//     gravity: new CANNON.Vec3(0, -9.82, 0), // Earth gravity
//   });

//   const shape = new CANNON.Box(new CANNON.Vec3(0.5, 0.5, 0.5));
//   const body = new CANNON.Body({
//     mass: 1,
//   });
//   body.addShape(shape, new CANNON.Vec3(0, 0.5, 0));
//   body.position.set(0, 5, 0);
//   world.addBody(body);

//   const groundShape = new CANNON.Plane();
//   const groundBody = new CANNON.Body({
//     mass: 0, // static
//   });
//   groundBody.addShape(groundShape);
//   groundBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0); // rotate plane flat
//   world.addBody(groundBody);

//   const clock = new Clock();

//   let model: any;

//   const cannonDebugger = CannonDebugger(scene, world, {
//     color: 0x00ff00, // debug frame color (green)
//   });

//   const loader = new GLTFLoader();

//   loader.load(
//     "/models/plant/potted_plant_04_1k.gltf",
//     (gltf) => {
//       model = gltf.scene;
//       model.scale.addScalar(5);
//       scene.add(model);
//     },
//     (xhr) => {
//       console.log((xhr.loaded / xhr.total) * 100 + "% loaded"); // progress
//     },
//     (error) => {
//       console.error("Error loading model:", error);
//     }
//   );

//   function animate(time: number) {
//     const delta = clock.getDelta();
//     world.step(1 / 60, delta, 3);

//     // Sync model with physics body
//     if (model) {
//       model.position.copy(body.position);
//       model.quaternion.copy(body.quaternion);
//     }
//     controls.update();
//     cannonDebugger.update();

//     renderer.render(scene, camera);
//   }
//   renderer.setAnimationLoop(animate);
// }

window.addEventListener("DOMContentLoaded", () => {
  new App();
});
