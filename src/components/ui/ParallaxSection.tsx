import type { CSSProperties, ReactNode } from "react";

type ParallaxSectionProps = {
  children: ReactNode;
  /** Recorrido total en px de la sección (± distance / 2). */
  distance?: number;
  className?: string;
};

/**
 * Parallax suave entre secciones usando scroll-driven animations (CSS).
 * No usa JS: el navegador interpola el desplazamiento en el compositor.
 * Si el navegador no soporta `animation-timeline` o el usuario prefiere
 * movimiento reducido, la sección queda estática.
 */
export default function ParallaxSection({
  children,
  distance = 70,
  className,
}: ParallaxSectionProps) {
  return (
    <div
      className={["parallax-section", className].filter(Boolean).join(" ")}
      style={{ "--parallax-distance": `${distance}px` } as CSSProperties}
    >
      {children}
    </div>
  );
}
