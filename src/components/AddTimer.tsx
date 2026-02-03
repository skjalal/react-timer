import { useRef, type FC, type JSX } from "react";

import Button from "./UI/Button.tsx";
import Form from "./UI/Form.tsx";
import Input from "./UI/Input.tsx";
import { useTimersContext } from "../store/TimerContext.tsx";
import type { FormHandle } from "../utils/data-types.ts";

const AddTimer: FC = (): JSX.Element => {
  const form = useRef<FormHandle>(null);
  const { addTimer } = useTimersContext();

  const handleSaveTimer = (data: unknown): void => {
    const extractedData = data as { name: string; duration: string };
    addTimer({ name: extractedData.name, duration: +extractedData.duration });
    form.current?.clear();
  };

  return (
    <Form ref={form} onSave={handleSaveTimer} id="add-timer">
      <Input type="text" label="Name" id="name" />
      <Input type="number" label="Duration" id="duration" />
      <p>
        <Button>Add Timer</Button>
      </p>
    </Form>
  );
};

export default AddTimer;
