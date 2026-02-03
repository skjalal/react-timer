import type { FC, JSX } from "react";
import type { InputProps } from "../../utils/data-types";

const Input: FC<InputProps> = ({ ref, label, id, ...props }): JSX.Element => {
  return (
    <p>
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} {...props} ref={ref} />
    </p>
  );
};

export default Input;
