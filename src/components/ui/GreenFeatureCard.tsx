import React from "react";

type GreenFeatureCardProps = {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export function GreenFeatureCard({
  title,
  description,
  icon,
  children,
  className = "",
  onClick,
}: GreenFeatureCardProps) {
  const Comp = onClick ? "button" : "div";

  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`group relative flex min-h-[180px] w-full flex-col items-center justify-center overflow-hidden rounded-[14px] bg-gradient-to-br from-[#00E676] via-[#5BEA7A] to-[#C6FF7A] px-6 py-7 text-center text-[#0A2A18] shadow-[0_10px_30px_rgba(0,230,118,0.18)] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(0,230,118,0.28)] ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.28),transparent_45%)] opacity-50 transition-opacity duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10 blur-2xl transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110"
      />

      <div className="relative z-10 flex w-full flex-col items-center">
        {icon ? (
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0A2A18]/[0.08] text-[#0A2A18] ring-1 ring-[#0A2A18]/10 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110 group-hover:bg-[#0A2A18]/[0.12]">
            {icon}
          </div>
        ) : null}

        {children ? (
          children
        ) : (
          <>
            {title ? (
              <h3 className="text-base font-bold leading-snug tracking-tight text-[#082314] [overflow-wrap:anywhere]">
                {title}
              </h3>
            ) : null}
            {description ? (
              <p className={`max-w-[28ch] text-sm leading-relaxed text-[#0D3320]/75 [overflow-wrap:anywhere] ${title ? "mt-2" : ""}`}>
                {description}
              </p>
            ) : null}
          </>
        )}
      </div>
    </Comp>
  );
}
