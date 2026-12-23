import React from "react";

/** Infinite horizontal marquee. Children are duplicated for a seamless loop. */
export default function Marquee({ children, reverse = false, speed = 40, className = "" }) {
  return (
    <div className={`marquee ${className}`}>
      <div
        className={`marquee-track ${reverse ? "is-reverse" : ""}`}
        style={{ animationDuration: `${speed}s` }}
      >
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
