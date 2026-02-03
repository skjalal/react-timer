import React, { type JSX, type PropsWithChildren } from "react";
import type { ButtonProps, AnchorProps } from "../../utils/data-types";

const isAnchorProps = (
  props: ButtonProps | AnchorProps,
): props is AnchorProps => {
  return "href" in props;
};

const Button: React.FC<PropsWithChildren<ButtonProps | AnchorProps>> = (
  props,
): JSX.Element => {
  if (isAnchorProps(props)) {
    return (
      <a className="button" {...props}>
        {props.children}
      </a>
    );
  }

  return (
    <button className="button" {...props}>
      {props.children}
    </button>
  );
};

export default Button;
