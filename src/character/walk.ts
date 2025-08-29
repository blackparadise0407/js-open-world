import type { Setter } from "solid-js";
import * as THREE from "three";

import { State } from "../state";
import type { Character } from "./character";
import type { ChangeState } from "../models/change-state";
import { UserInput } from "../user-input";

export class WalkState extends State {
  private velocity = new THREE.Vector3();
  constructor(
    character: Character,
    changeState: Setter<ChangeState | undefined>
  ) {
    super("walk", character, changeState);
  }

  public onReady(): void {
    this.character.playAnimation("walk");
    console.log("Enter Walk State");
  }

  public update(delta: number): void {
    const model = this.character.model;
    if (!model) {
      return;
    }
    const isSprinting = UserInput.isInputPressed("sprint");
    const speed = isSprinting ? 15 : 5;
    let moveX = 0;
    let moveZ = 0;

    if (UserInput.isInputPressed("up")) moveZ += 1;
    if (UserInput.isInputPressed("down")) moveZ -= 1;
    if (UserInput.isInputPressed("left")) moveX -= 1;
    if (UserInput.isInputPressed("right")) moveX += 1;
    if (isSprinting) {
      this.character.playAnimation("sprint");
    } else {
      this.character.playAnimation("walk");
    }
    // normalize input
    const length = Math.hypot(moveX, moveZ);
    if (length > 0) {
      moveX /= length;
      moveZ /= length;
    }

    // movement relative to camera yaw
    const forward = new THREE.Vector3();
    this.character.camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3();
    right.crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

    const moveDir = new THREE.Vector3();
    moveDir.addScaledVector(forward, moveZ);
    moveDir.addScaledVector(right, moveX);
    this.velocity.lerp(moveDir.multiplyScalar(speed), 10 * delta);

    // apply position change
    model.position.addScaledVector(this.velocity, delta);

    // rotate character to face move direction
    if (length > 0) {
      const targetQuaternion = new THREE.Quaternion();
      targetQuaternion.setFromUnitVectors(
        new THREE.Vector3(0, 0, 1),
        moveDir.clone().normalize()
      );
      model.quaternion.slerp(targetQuaternion, 0.2);
    }

    if (moveDir.lengthSq() === 0) {
      this.changeState(this, "idle");
    }
  }
}
