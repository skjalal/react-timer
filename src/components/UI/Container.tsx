import React, { type JSX, type PropsWithChildren } from "react";
import type { ContainerProps } from "../../utils/data-types";

const Container: React.FC<PropsWithChildren<ContainerProps>> = ({
  as,
  children,
  ...props
}): JSX.Element => {
  const Component = as || "div";
  return <Component {...props}>{children}</Component>;
};

export default Container;
