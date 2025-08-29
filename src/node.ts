import type { InputMap } from "./models/input-map";

export class Node {
  onReady(): void {}
  update(deltaTime: number): void {}
  physicUpdate(deltaTime: number): void {}
  input(input: InputMap): void {}
}
