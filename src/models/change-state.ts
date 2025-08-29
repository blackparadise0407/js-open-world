import type { State } from "../state";

export type ChangeState = {
  state: State;
  nextStateName: string;
};
