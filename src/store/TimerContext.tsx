import { createContext, useContext } from "react";
import type {
  Action,
  Timer,
  TimersContextValue,
  TimersState,
} from "../utils/data-types";

export const TimersContext = createContext<TimersContextValue>({
  isRunning: true,
  timers: [],
  addTimer: (timerData: Timer): void =>
    console.log("Default timer: " + timerData.name),
  startTimers: (): void => {},
  stopTimers: (): void => {},
});

export const useTimersContext = (): TimersContextValue => {
  const timersCtx = useContext<TimersContextValue>(TimersContext);

  if (timersCtx === null) {
    throw new Error("TimersContext is null - that should not be the case!");
  }

  return timersCtx;
};

export const initialState: TimersState = {
  isRunning: true,
  timers: [],
};

export const timersReducer = (
  state: TimersState,
  action: Action,
): TimersState => {
  if (action.type === "START_TIMERS") {
    return {
      ...state,
      isRunning: true,
    };
  }
  if (action.type === "STOP_TIMERS") {
    return {
      ...state,
      isRunning: false,
    };
  }
  if (action.type === "ADD_TIMER") {
    return {
      ...state,
      timers: [
        ...state.timers,
        {
          name: action.payload.name,
          duration: action.payload.duration,
        },
      ],
    };
  }

  return state;
};
