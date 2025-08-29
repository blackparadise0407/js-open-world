import type { InputMap } from "./models/input-map";

export class UserInput {
  public static readonly input: InputMap = {
    up: false,
    down: false,
    left: false,
    right: false,
    sprint: false,
  };

  constructor() {
    this.setupEventListener();
  }

  public static isInputPressed(key: keyof InputMap): boolean {
    return !!this.input[key];
  }

  private setupEventListener(): void {
    document.addEventListener("keydown", this.handleKeyDown.bind(this));
    document.addEventListener("keyup", this.handleKeyUp.bind(this));
  }

  private handleKeyDown(event: KeyboardEvent): void {
    this.handleKey(event, true);
  }

  private handleKeyUp(event: KeyboardEvent): void {
    this.handleKey(event, false);
  }

  private handleKey(event: KeyboardEvent, isKeyDown: boolean): void {
    const key = event.key.toLowerCase();
    switch (key) {
      case "arrowup":
      case "w":
        UserInput.input.up = isKeyDown;
        break;
      case "arrowdown":
      case "s":
        UserInput.input.down = isKeyDown;
        break;
      case "arrowleft":
      case "a":
        UserInput.input.left = isKeyDown;
        break;
      case "arrowright":
      case "d":
        UserInput.input.right = isKeyDown;
        break;
      case "shift":
        UserInput.input.sprint = isKeyDown;
        break;
    }
  }
}
