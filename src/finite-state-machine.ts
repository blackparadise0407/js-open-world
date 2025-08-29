import { createEffect, type Setter, type Signal } from "solid-js";

import type { Character } from "./character/character";
import type { InputMap } from "./models/input-map";
import { Node } from "./node";
import { type State } from "./state";
import { type ChangeState } from "./models/change-state";

export class FiniteStateMachine extends Node {
  private currentState: State | null = null;
  private states: Record<string, State> = {};

  constructor(
    signal: Signal<ChangeState | undefined>,
    character: Character,
    states: Array<{
      new (
        character: Character,
        changeState: Setter<ChangeState | undefined>
      ): State;
    }>
  ) {
    super();
    const [transition, changeState] = signal;
    states.forEach((StateClass) => {
      const c = new StateClass(character, changeState);
      this.states[c.name] = c;
    });
    const idleState = this.states["idle"];
    this.currentState = idleState;
    if (this.currentState) {
      this.currentState.onReady();
    }

    createEffect(() => {
      const data = transition();
      if (!data) {
        return;
      }
      const { state, nextStateName } = data;
      this.changeState(state, nextStateName);
    });
  }

  public onReady(): void {
    if (this.currentState) {
      this.currentState.onReady();
    }
  }

  public physicUpdate(deltaTime: number): void {
    if (this.currentState) {
      this.currentState.physicUpdate(deltaTime);
    }
  }

  public update(deltaTime: number) {
    if (this.currentState) {
      this.currentState.update(deltaTime);
    }
  }

  public input(input: InputMap): void {
    if (this.currentState) {
      this.currentState.input(input);
    }
  }

  private changeState(state: State, nextStateName: string): void {
    if (state !== this.currentState) {
      return;
    }
    const newState = this.states[nextStateName];
    if (!newState) {
      return;
    }

    if (state.name === newState.name) {
      return;
    }

    if (this.currentState) {
      this.currentState.exit();
    }
    this.currentState = newState;
    this.currentState.onReady();
  }
}
