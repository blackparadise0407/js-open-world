import type { Setter } from "solid-js";

import { State } from "../state";
import { UserInput } from "../user-input";
import type { Character } from "./character";
import type { ChangeState } from "../models/change-state";

export class IdleState extends State {
  constructor(
    character: Character,
    changeState: Setter<ChangeState | undefined>
  ) {
    super("idle", character, changeState);
  }

  public onReady(): void {
    console.log("Entering Idle State");
    this.character.playAnimation("idle");
  }

  public update(deltaTime: number): void {
    if (
      UserInput.isInputPressed("up") ||
      UserInput.isInputPressed("down") ||
      UserInput.isInputPressed("left") ||
      UserInput.isInputPressed("right")
    ) {
      this.changeState(this, "walk");
    }
  }

  public exit(): void {
    console.log("Exitting Idle State");
  }
}
