import React from "react";

export interface CamaleonLoaderProps {
  logoSrc?: string;
  logoAlt?: string;
  logoComponent?: React.ReactNode;
  ringColorClass?: string;
  label?: string;
  className?: string;
}

export default function CamaleonLoader({
  logoSrc = "/camaleon-logo.svg",
  logoAlt = "Logo de Camale?n",
  logoComponent,
  ringColorClass = "border-t-blue-400",
  label,
  className = "",
}: CamaleonLoaderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 ${className}`.trim()}
      role="status"
      aria-live="polite"
      aria-label={label ?? "Cargando"}
    >
      <div className="relative flex h-28 w-28 items-center justify-center">
        <div
          aria-hidden="true"
          className={`absolute inset-0 rounded-full border-8 border-gray-300 ${ringColorClass} animate-spin`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="h-12 w-12 rounded-full bg-current opacity-10 animate-ping" />
        </div>
        <div className="relative z-10 flex h-12 w-12 items-center justify-center animate-pulse">
          {logoComponent ?? (
            <img
              src={logoSrc}
              alt={logoAlt}
              className="h-full w-full object-contain"
              draggable={false}
            />
          )}
        </div>
      </div>
      {label ? (
        <p className="text-sm font-medium tracking-wide text-gray-500 animate-pulse">
          {label}
        </p>
      ) : null}
    </div>
  );
}
