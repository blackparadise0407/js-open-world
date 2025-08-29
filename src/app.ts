import CannonDebugger from "cannon-es-debugger";
import { createSignal } from "solid-js";
import * as THREE from "three";

import { Character } from "./character/character";
import { IdleState } from "./character/idle";
import { SprintState } from "./character/sprint";
import { WalkState } from "./character/walk";
import { FiniteStateMachine } from "./finite-state-machine";
import { PhysicsWorld } from "./physics-world";
import { ThirdPersonCamera } from "./third-person-camera";
import { UserInput } from "./user-input";
import grassTexture from "./assets/grass.avif";
import grassNormalMap from "./assets/grass_normal_map.png";
import grassRoughnessMap from "./assets/grass_roughness_map.png";

const textureLoader = new THREE.TextureLoader();

export class App {
  private renderer = new THREE.WebGLRenderer({
    antialias: true,
    canvas: document.getElementById("root")!,
  });
  private camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  private clock = new THREE.Clock();
  private scene = new THREE.Scene();
  private thirdPersonCamera?: ThirdPersonCamera | null;
  private fsm?: FiniteStateMachine | null;
  private character?: Character;
  private physics: PhysicsWorld;
  private cannonDebugger?: ReturnType<typeof CannonDebugger>;

  constructor() {
    new UserInput();
    this.physics = new PhysicsWorld();

    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    document.body.appendChild(this.renderer.domElement);

    this.cannonDebugger = CannonDebugger(this.scene, this.physics.world, {
      color: 0x00ff00,
    });
    this.setupEnvironment();
    this.setupLights();
    if (import.meta.env.DEV) {
      this.setupHelpers();
    }
    window.addEventListener("resize", this.onWindowResize.bind(this), false);

    this.init();
    this.animate();

    this.character = new Character(this.scene, this.camera);

    this.character.load().then((self) => {
      this.fsm = new FiniteStateMachine(createSignal(), self, [
        IdleState,
        WalkState,
        SprintState,
      ]);
      const model = self.model;
      if (model) {
        this.thirdPersonCamera = new ThirdPersonCamera(this.camera, model);
      }
    });
  }

  async init() {}

  private onWindowResize(): void {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  private update(delta: number): void {
    this.cannonDebugger?.update();
    this.thirdPersonCamera?.update();
    this.fsm?.update(delta);
    this.character?.update(delta);
    this.fsm?.input(UserInput.input);
  }

  private render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  private animate(): void {
    requestAnimationFrame(this.animate.bind(this));
    const delta = this.clock.getDelta();
    this.update(delta);
    this.render();
  }

  private setupEnvironment(): void {
    // Ground plane (light gray, like a flat floor)
    const groundGeo = new THREE.PlaneGeometry(200, 200);
    const map = textureLoader.load(grassTexture);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(50, 50); // adjust tiling

    const normalMap = textureLoader.load(grassNormalMap);
    const roughnessMap = textureLoader.load(grassRoughnessMap);

    const groundMat = new THREE.MeshStandardMaterial({
      color: 0xdcdcdc, // light gray (like your screenshot)
      roughness: 1, // matte look (not shiny)
      metalness: 0, // no metal effect
      map,
      normalMap,
      roughnessMap,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Sky background (gradient-like color)
    this.scene.background = new THREE.Color(0x87ceeb); // light blue
  }

  private setupLights(): void {
    // --- Ambient light (soft fill, like sky) ---
    const ambient = new THREE.AmbientLight(0xfff5e1, 0.6); // warm soft morning light
    this.scene.add(ambient);

    // --- Directional light (the sun) ---
    const sun = new THREE.DirectionalLight(0xffe7b3, 1.2);
    sun.position.set(10, 20, -10); // morning sun angle
    sun.castShadow = true;

    // shadow quality
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 100;
    sun.shadow.camera.left = -20;
    sun.shadow.camera.right = 20;
    sun.shadow.camera.top = 20;
    sun.shadow.camera.bottom = -20;

    this.scene.add(sun);

    // --- Hemisphere light (blue sky + ground bounce) ---
    const hemi = new THREE.HemisphereLight(0x87ceeb, 0x444444, 0.4); // sky blue + dark ground
    this.scene.add(hemi);

    // --- Fog for atmosphere ---
    this.scene.fog = new THREE.Fog(0x87ceeb, 30, 150); // light blue fog

    // --- Sky color (background) ---
    this.scene.background = new THREE.Color(0x87ceeb); // morning sky blue

    const hemiLight = new THREE.HemisphereLight(0xffffbb, 0x080820, 1);
    this.scene.add(hemiLight);
  }

  private setupHelpers(): void {
    const axesHelper = new THREE.AxesHelper(100);
    this.scene.add(axesHelper);
  }
}
