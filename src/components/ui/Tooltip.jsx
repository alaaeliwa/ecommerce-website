import React, { useState } from "react";
import "./Tooltip.css";

export function Tooltip({ text, children, position = "top" }) {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className="tooltip-wrapper"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}

      {visible && (
        <div className={`tooltip-box tooltip-${position}`}>
          {text}
          <span className="tooltip-arrow" />
        </div>
      )}
    </div>
  );
}
