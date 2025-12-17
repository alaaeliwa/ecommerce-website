import React from "react";
import "./Badge.css";

function Badge({ variant = "default", children, className = "", ...props }) {
  return (
    <div className={`badge ${variant} ${className}`} {...props}>
      {children}
    </div>
  );
}

export { Badge };
