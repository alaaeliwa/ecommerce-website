import React from "react";
import "./ScrollArea.css";
const ScrollArea = React.forwardRef(
  ({ className = "", children, ...props }, ref) => {
    return (
      <div ref={ref} className={`scroll-area ${className}`} {...props}>
        <div className="scroll-area-viewport">{children}</div>
      </div>
    );
  }
);
ScrollArea.displayName = "ScrollArea";
const ScrollBar = React.forwardRef(
  ({ className = "", orientation = "vertical", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`scrollbar ${orientation} ${className}`}
        {...props}
      >
        <div className="scrollbar-thumb"></div>
      </div>
    );
  }
);
ScrollBar.displayName = "ScrollBar";

export { ScrollArea, ScrollBar };
