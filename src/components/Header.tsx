import type { FC, JSX } from "react";
import Button from "./UI/Button.tsx";
import { useTimersContext } from "../store/TimerContext.tsx";

const Header: FC = (): JSX.Element => {
  const timersCtx = useTimersContext();

  return (
    <header>
      <h1>ReactTimer</h1>

      <Button
        onClick={
          timersCtx.isRunning ? timersCtx.stopTimers : timersCtx.startTimers
        }
      >
        {timersCtx.isRunning ? "Stop" : "Start"} Timers
      </Button>
    </header>
  );
};

export default Header;
