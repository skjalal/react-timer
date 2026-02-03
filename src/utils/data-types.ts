import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ElementType,
  FormHTMLAttributes,
  InputHTMLAttributes,
  Ref,
} from "react";

type ContainerProps = {
  as?: ElementType;
};

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement>;
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  id: string;
  ref?: Ref<HTMLInputElement>;
};
type FormHandle = {
  clear: () => void;
};
type FormProps = FormHTMLAttributes<HTMLFormElement> & {
  onSave: (value: unknown) => void;
  ref: Ref<FormHandle>;
};

type Timer = {
  name: string;
  duration: number;
};

type TimersState = {
  isRunning: boolean;
  timers: Timer[];
};

type TimersContextValue = TimersState & {
  addTimer: (timerData: Timer) => void;
  startTimers: () => void;
  stopTimers: () => void;
};

type StartTimersAction = {
  type: "START_TIMERS";
};

type StopTimersAction = {
  type: "STOP_TIMERS";
};

type AddTimerAction = {
  type: "ADD_TIMER";
  payload: Timer;
};

type Action = StartTimersAction | StopTimersAction | AddTimerAction;

export type {
  ContainerProps,
  AnchorProps,
  ButtonProps,
  FormProps,
  FormHandle,
  InputProps,
  Timer,
  TimersState,
  TimersContextValue,
  StartTimersAction,
  StopTimersAction,
  AddTimerAction,
  Action,
};
