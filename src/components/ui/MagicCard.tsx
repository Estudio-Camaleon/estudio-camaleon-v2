import React from "react";

type MagicCardProps = {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export function MagicCard({
  title,
  description,
  icon,
  children,
  className = "",
  onClick,
}: MagicCardProps) {
  return (
    <div
      onClick={onClick}
      className={`group relative rounded-2xl bg-gradient-to-l from-[#00ff87] to-[#60efff] p-[5px] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-3 ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 -z-10 rounded-2xl bg-gradient-to-l from-[#00ff87] to-[#60efff] opacity-75 blur-xl transition-opacity duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-100"
      />

      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[10px] bg-[#212121] text-white transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,255,135,0.16),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(96,239,255,0.10),transparent_45%)] opacity-80 transition-opacity duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-100"
        />

        {children ? (
          <div className="relative z-10 flex h-full flex-col">{children}</div>
        ) : (
          <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8">
            {icon ? (
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-[10px] border border-[#00ff87]/25 bg-[#00ff87]/[0.08] text-[#00ff87] shadow-[0_0_24px_rgba(0,255,135,0.12)] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 group-hover:border-[#00ff87]/45 group-hover:shadow-[0_0_30px_rgba(0,255,135,0.22)]">
                {icon}
              </div>
            ) : null}
            <div className="transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1">
              {title ? (
                <h3 className="text-2xl font-bold leading-tight text-white transition-colors duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:text-[#00ff87]">
                  {title}
                </h3>
              ) : null}
              {description ? (
                <p className={`text-sm leading-relaxed text-white/68 transition-colors duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:text-white/82 ${title ? "mt-3" : ""}`}>
                  {description}
                </p>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
