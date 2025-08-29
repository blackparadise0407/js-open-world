// PhysicsWorld.ts
import * as CANNON from "cannon-es";

export class PhysicsWorld {
  public world: CANNON.World;

  constructor() {
    this.world = new CANNON.World();
    this.world.gravity.set(0, -9.82, 0); // Earth gravity
    this.world.broadphase = new CANNON.SAPBroadphase(this.world);
    this.world.allowSleep = true;
  }

  public step(delta: number): void {
    this.world.step(1 / 60, delta, 3); // fixed timestep
  }
}
