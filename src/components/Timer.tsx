import { type FC, type JSX, useEffect, useRef, useState } from "react";
import Container from "./UI/Container.tsx";
import { type Timer as TimerProps } from "../utils/data-types.ts";
import { useTimersContext } from "../store/TimerContext.tsx";

const Timer: FC<TimerProps> = ({ name, duration }): JSX.Element => {
  const interval = useRef<number>(0);
  const [remainingTime, setRemainingTime] = useState<number>(duration * 1000);
  const { isRunning } = useTimersContext();

  useEffect(() => {
    let timer: number;
    if (isRunning) {
      timer = setInterval(() => {
        setRemainingTime((prevTime) => {
          if (prevTime <= 0) {
            return prevTime;
          }
          return prevTime - 50;
        });
      }, 50);
      interval.current = timer;
    } else if (interval.current > 0) {
      clearInterval(interval.current);
    }
    return () => clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    if (remainingTime <= 0) {
      clearInterval(interval.current);
    }
  }, [remainingTime]);

  const formattedRemainingTime = (remainingTime / 1000).toFixed(2);
  return (
    <Container as="article">
      <h2>{name}</h2>
      <p>
        <progress max={duration * 1000} value={remainingTime} />
      </p>
      <p>{formattedRemainingTime}</p>
    </Container>
  );
};

export default Timer;
