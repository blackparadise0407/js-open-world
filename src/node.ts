import type { InputMap } from "./models/input-map";

export class Node {
  onReady(): void {}
  update(_deltaTime: number): void {}
  physicUpdate(_deltaTime: number): void {}
  input(_input: InputMap): void {}
}
