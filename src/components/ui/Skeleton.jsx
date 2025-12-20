import React from "react";
import styles from "./Skeleton.module.css";

export const Skeleton = ({ width, height, style }) => {
  return (
    <div
      className={styles.skeleton}
      style={{
        width,
        height,
        ...style,
      }}
    />
  );
};
