import * as THREE from "three";
import { FBXLoader } from "three/examples/jsm/Addons.js";

import type { InputMap } from "../models/input-map";
import { Node } from "../node";

export class Character extends Node {
  public camera: THREE.Camera;

  private readonly playback: Record<string, THREE.AnimationAction> = {};
  private mixer?: THREE.AnimationMixer;
  private loader = new FBXLoader();
  private scene: THREE.Scene;
  private _model?: THREE.Group;
  private currentAnimation: THREE.AnimationAction | null = null;

  constructor(scene: THREE.Scene, camera: THREE.Camera) {
    super();
    this.scene = scene;
    this.camera = camera;
  }

  public get model(): THREE.Group | undefined {
    return this._model;
  }

  public async load(): Promise<Character> {
    const fbx = await this.loader.loadAsync("/assets/models/Y Bot.fbx");
    fbx.scale.set(0.02, 0.02, 0.02);
    this.mixer = new THREE.AnimationMixer(fbx);
    this._model = fbx;
    this._model.traverse((child) => {
      child.castShadow = true;
      child.receiveShadow = true;
    });
    this.scene.add(fbx);

    await this.loadAnimations(["idle", "walk", "sprint"]);

    return this;
  }

  public update(delta: number): void {
    this.mixer?.update(delta);
  }

  public playAnimation(name: string): void {
    const nextAnimation = this.playback[name];
    if (nextAnimation !== this.currentAnimation) {
      nextAnimation.reset().play();
      this.currentAnimation?.crossFadeTo(nextAnimation, 0.2, true);
      this.currentAnimation = nextAnimation;
    }
  }

  input(input: InputMap): void {}
  onReady(): void {}
  physicUpdate(deltaTime: number): void {}

  private async loadAnimations(names: string[]): Promise<void[]> {
    return Promise.all(names.map((name) => this.loadAnimation(name)));
  }

  private async loadAnimation(name: string): Promise<void> {
    const animation = await this.loader.loadAsync(
      `/assets/animations/${name}.fbx`
    );
    if (this.mixer) {
      this.playback[name] = this.mixer?.clipAction(animation.animations[0]);
    }
  }
}
