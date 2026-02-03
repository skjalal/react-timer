import type { FC, JSX } from "react";
import { useTimersContext } from "../store/TimerContext.tsx";
import Timer from "./Timer.tsx";

const Timers: FC = (): JSX.Element => {
  const { timers } = useTimersContext();
  return (
    <ul>
      {timers.map((timer) => (
        <li key={timer.name}>
          <Timer {...timer} />
        </li>
      ))}
    </ul>
  );
};

export default Timers;
