import * as CANNON from "cannon-es";

export function createCapsule(radius = 0.5, height = 1.8) {
  const sphereShape = new CANNON.Sphere(radius);
  const capsuleBody = new CANNON.Body({ mass: 1 });

  // middle cylinder
  const cylinderHeight = height - 2 * radius;
  if (cylinderHeight > 0) {
    const cyl = new CANNON.Cylinder(radius, radius, cylinderHeight, 8);
    const quat = new CANNON.Quaternion();
    quat.setFromEuler(Math.PI, 0, 0);
    capsuleBody.addShape(cyl, new CANNON.Vec3(0, 0, 0), quat);
  }

  // top sphere
  capsuleBody.addShape(sphereShape, new CANNON.Vec3(0, cylinderHeight / 2, 0));
  // bottom sphere
  capsuleBody.addShape(sphereShape, new CANNON.Vec3(0, -cylinderHeight / 2, 0));

  return capsuleBody;
}
