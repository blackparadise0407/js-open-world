import * as THREE from "three";

export class ThirdPersonCamera {
  public cameraOffset = new THREE.Vector3(-4, 4, 1);
  private lookAtOffset = new THREE.Vector3(6, 0, 1);
  public lerpSpeed = 0.1;
  private camera: THREE.PerspectiveCamera;
  private target: THREE.Object3D | null;
  private yaw = 0;
  private pitch = 0;
  private sensitivity = 0.001;
  private pitchLimit = { min: -Math.PI / 6, max: Math.PI / 6 }; // look down/up limits

  constructor(camera: THREE.PerspectiveCamera, target: THREE.Object3D) {
    this.camera = camera;
    this.target = target;

    this.initMouseControls();
  }

  private initMouseControls(): void {
    const canvas = document.getElementById("root")!;

    // Request pointer lock on click
    canvas.addEventListener("click", () => {
      canvas.requestPointerLock();
    });

    // Mouse movement
    document.addEventListener("mousemove", (event) => {
      this.yaw -= event.movementX * this.sensitivity;
      this.pitch += event.movementY * this.sensitivity;

      // Clamp pitch so camera doesn’t flip
      this.pitch = Math.max(
        this.pitchLimit.min,
        Math.min(this.pitchLimit.max, this.pitch)
      );
    });
  }

  // public update() {
  //   if (!this.target) return;

  //   // Player position
  //   const targetPos = new THREE.Vector3();
  //   this.target.getWorldPosition(targetPos);

  //   // Rotation from yaw/pitch
  //   const quaternion = new THREE.Quaternion();
  //   quaternion.setFromEuler(new THREE.Euler(this.pitch, this.yaw, 0, "YXZ"));

  //   // Desired position = player + rotated offset
  //   const desiredPos = targetPos
  //     .clone()
  //     .add(this.offset.clone().applyQuaternion(quaternion));

  //   // Smooth camera movement
  //   this.camera.position.lerp(desiredPos, this.lerpSpeed);

  //   // Look at player
  //   this.camera.lookAt(targetPos);
  // }

  public update(): void {
    if (!this.target) return;

    // Player position
    const cameraPos = new THREE.Vector3();
    this.target.getWorldPosition(cameraPos);

    const lookAtPos = new THREE.Vector3();
    this.target.getWorldPosition(lookAtPos);

    // Rotation from yaw/pitch
    const quaternion = new THREE.Quaternion();
    quaternion.setFromEuler(new THREE.Euler(this.pitch, this.yaw, 0, "YXZ"));

    lookAtPos.add(
      this.lookAtOffset.clone().applyQuaternion(quaternion).multiplyScalar(80)
    );
    cameraPos.add(this.cameraOffset.clone().applyQuaternion(quaternion));

    // Smooth camera movement
    this.camera.position.lerp(cameraPos, this.lerpSpeed);

    // Look at player
    this.camera.lookAt(lookAtPos);
  }
}
