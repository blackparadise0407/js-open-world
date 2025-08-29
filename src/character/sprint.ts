import type { Setter } from "solid-js";

import type { ChangeState } from "../models/change-state";
import { State } from "../state";
import type { Character } from "./character";

export class SprintState extends State {
  constructor(
    character: Character,
    changeState: Setter<ChangeState | undefined>
  ) {
    super("sprint", character, changeState);
  }

  public onReady(): void {
    this.character.playAnimation("sprint");
  }

  public update(deltaTime: number): void {}
}
