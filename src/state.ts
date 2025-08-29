import type { Setter } from "solid-js";
import type { Character } from "./character/character";
import type { InputMap } from "./models/input-map";
import type { Node } from "./node";
import type { ChangeState } from "./models/change-state";

export class State implements Node {
  private _name: string;
  public character: Character;
  private _changeState: Setter<ChangeState | undefined>;

  public get name(): string {
    return this._name;
  }

  constructor(
    name: string,
    character: Character,
    changeState: Setter<ChangeState | undefined>
  ) {
    this._name = name;
    this.character = character;
    this._changeState = changeState;
  }

  public onReady(): void {}

  public update(deltaTime: number): void {}

  public physicUpdate(deltaTime: number): void {}

  public input(input: InputMap): void {}

  public exit(): void {}

  public changeState(state: State, nextStateName: string): void {
    this._changeState({ state, nextStateName });
  }
}
