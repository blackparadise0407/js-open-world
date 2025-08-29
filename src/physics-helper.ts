import type { Body } from "cannon-es";
import type { Object3D } from "three";

export class PhysicsHelper {
  static sync(mesh: Object3D, body: Body) {
    mesh.position.copy(body.position as any);
    mesh.quaternion.copy(body.quaternion as any);
  }
}
