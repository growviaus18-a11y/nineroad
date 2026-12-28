import React from "react";

export default function KineticLabel({ text, hoverText }) {
  return (
    <span className="relative inline-flex flex-col overflow-hidden h-[1.3em] leading-[1.3em]">
      <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-300 ease-out translate-y-0 group-hover:-translate-y-full"
      >
        {hoverText}
      </span>
    </span>
  );
}
