import { useReducer, type FC, type JSX, type PropsWithChildren } from "react";
import { TimersContext, timersReducer, initialState } from "./TimerContext";
import type { TimersContextValue } from "../utils/data-types";

const TimersContextProvider: FC<PropsWithChildren> = ({
  children,
}): JSX.Element => {
  const [timersState, dispatch] = useReducer(timersReducer, initialState);
  const ctx: TimersContextValue = {
    timers: timersState.timers,
    isRunning: timersState.isRunning,
    addTimer(timerData) {
      dispatch({ type: "ADD_TIMER", payload: timerData });
    },
    startTimers() {
      dispatch({ type: "START_TIMERS" });
    },
    stopTimers() {
      dispatch({ type: "STOP_TIMERS" });
    },
  };
  return <TimersContext value={ctx}>{children}</TimersContext>;
};

export default TimersContextProvider;
