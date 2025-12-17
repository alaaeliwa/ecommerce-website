import React, { forwardRef } from "react";
import "./Input.css";

export const Input = forwardRef(
  ({ type = "text", className = "", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={`custom-input ${className}`}
        {...props}
      />
    );
  }
);
