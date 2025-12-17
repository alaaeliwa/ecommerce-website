import React from "react";
import "./Button.css";

function Button({
  variant = "default",
  size = "default",
  className = "",
  children,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? "span" : "button";

  return (
    <Comp className={`btn ${variant} ${size} ${className}`} {...props}>
      {children}
    </Comp>
  );
}

export { Button };
