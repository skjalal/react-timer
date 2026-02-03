import {
  useImperativeHandle,
  useRef,
  type FC,
  type JSX,
  type PropsWithChildren,
  type SubmitEvent,
} from "react";
import type { FormProps } from "../../utils/data-types";

const Form: FC<PropsWithChildren<FormProps>> = ({
  ref,
  onSave,
  children,
  ...otherProps
}): JSX.Element => {
  const form = useRef<HTMLFormElement>(null);
  useImperativeHandle(ref, () => {
    return {
      clear() {
        console.log("CLEARING");
        form.current?.reset();
      },
    };
  });
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    onSave(data);
  };
  return (
    <form onSubmit={handleSubmit} {...otherProps} ref={form}>
      {children}
    </form>
  );
};

export default Form;
