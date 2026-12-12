"use client";

import React from "react";

type Props = {
  direction?: "left" | "right";
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
};

export default function CircleArrowButton({
  direction = "right",
  onClick,
  className = "",
  ariaLabel = "Siguiente",
}: Props) {
  const isLeft = direction === "left";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`group relative block h-14 w-14 cursor-pointer overflow-hidden border-0 bg-transparent p-0 outline-none ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[7px] rounded-full border-[3px] border-[#22c55e]/70 transition-[opacity,transform,box-shadow] duration-500 [transition-timing-function:cubic-bezier(0.455,0.03,0.515,0.955)] group-hover:scale-[0.7] group-hover:opacity-0 group-focus-visible:scale-[0.7] group-focus-visible:opacity-0"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[7px] scale-[1.3] rounded-full border-[3px] border-[#22c55e] opacity-0 shadow-[0_0_18px_rgba(34,197,94,0.55)] transition-[opacity,transform,box-shadow] duration-500 [transition-timing-function:cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
      />

      <span
        className={`absolute left-0 top-0 flex transition-transform duration-400 [transition-timing-function:cubic-bezier(0.77,0,0.175,1)] group-hover:-translate-x-14 group-focus-visible:-translate-x-14 ${isLeft ? "rotate-180" : ""}`}
      >
        <span className="mx-[18px] mt-[17px] block h-5 w-5 fill-[#22c55e]">
          <svg viewBox="0 0 46 40" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
            <path d="M46 20.038c0-.7-.3-1.5-.8-2.1l-16-17c-1.1-1-3.2-1.4-4.4-.3-1.2 1.1-1.2 3.3 0 4.4l11.3 11.9H3c-1.7 0-3 1.3-3 3s1.3 3 3 3h33.1l-11.3 11.9c-1 1-1.2 3.3 0 4.4 1.2 1.1 3.3.8 4.4-.3l16-17c.5-.5.8-1.1.8-1.9z" />
          </svg>
        </span>
        <span className="mx-[18px] mt-[17px] block h-5 w-5 fill-[#22c55e]">
          <svg viewBox="0 0 46 40" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
            <path d="M46 20.038c0-.7-.3-1.5-.8-2.1l-16-17c-1.1-1-3.2-1.4-4.4-.3-1.2 1.1-1.2 3.3 0 4.4l11.3 11.9H3c-1.7 0-3 1.3-3 3s1.3 3 3 3h33.1l-11.3 11.9c-1 1-1.2 3.3 0 4.4 1.2 1.1 3.3.8 4.4-.3l16-17c.5-.5.8-1.1.8-1.9z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
