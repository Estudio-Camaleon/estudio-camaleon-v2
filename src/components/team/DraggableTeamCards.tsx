"use client";

import { useState } from "react";
import { motion, useMotionValue, useTransform, animate, type PanInfo } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";
import CircleArrowButton from "@/components/ui/CircleArrowButton";

export type DraggableTeamMember = {
  name: string;
  role: string;
  specialty: string;
  image: string;
  links?: {
    github?: string;
    linkedin?: string;
    email?: string;
  };
};

type Props = {
  items: DraggableTeamMember[];
  className?: string;
};

function Card({
  member,
  index,
  total,
  onCycle,
}: {
  member: DraggableTeamMember;
  index: number;
  total: number;
  onCycle: (direction: number) => void;
}) {
  const isTop = index === 0;
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-15, 0, 15]);
  const opacity = useTransform(x, [-260, -160, 0, 160, 260], [0.45, 1, 1, 1, 0.45]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;
    const threshold = 100;
    const velocityThreshold = 500;

    if (Math.abs(offset) > threshold || Math.abs(velocity) > velocityThreshold) {
      const direction = offset !== 0 ? Math.sign(offset) : Math.sign(velocity || 1);
      animate(x, direction * 700, {
        type: "spring",
        stiffness: 260,
        damping: 28,
        velocity,
        onComplete: () => onCycle(direction),
      });
    } else {
      animate(x, 0, { type: "spring", stiffness: 320, damping: 28 });
    }
  };

  return (
    <motion.div
      className="absolute left-1/2 top-0 h-[420px] w-80 max-w-[calc(100vw-3rem)] -translate-x-1/2 cursor-grab overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 shadow-[0_24px_70px_rgba(0,0,0,0.45)] active:cursor-grabbing"
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        opacity: isTop ? opacity : 1,
        zIndex: total - index,
      }}
      animate={{
        scale: 1 - index * 0.05,
        y: index * 10,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={isTop ? handleDragEnd : undefined}
      whileTap={isTop ? { cursor: "grabbing" } : undefined}
    >
      <img
        src={member.image}
        alt={member.name}
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-left text-white">
        <h3 className="text-xl font-bold leading-tight tracking-tight">{member.name}</h3>
        <p className="mt-1 text-sm text-neutral-300">{member.role}</p>
        <p className="mt-1 text-xs leading-relaxed text-neutral-400">{member.specialty}</p>

        {(member.links?.github || member.links?.linkedin || member.links?.email) && (
          <div className="mt-4 flex gap-3">
            {member.links?.github ? (
              <a
                href={member.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`GitHub de ${member.name}`}
                className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-white"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <FaGithub className="h-4 w-4" />
              </a>
            ) : null}
            {member.links?.linkedin ? (
              <a
                href={member.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`LinkedIn de ${member.name}`}
                className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-white"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <FaLinkedinIn className="h-4 w-4" />
              </a>
            ) : null}
            {member.links?.email ? (
              <a
                href={`mailto:${member.links.email}`}
                aria-label={`Email de ${member.name}`}
                className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-white"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <FaEnvelope className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function DraggableTeamCards({ items, className = "" }: Props) {
  const [cards, setCards] = useState(items);

  const itemsKey = items.map((i) => i.name).join("|");
  const [prevKey, setPrevKey] = useState(itemsKey);
  if (itemsKey !== prevKey) {
    setPrevKey(itemsKey);
    setCards(items);
  }

  const cycle = (direction: number) => {
    setCards((prev) => {
      if (prev.length <= 1) return prev;
      if (direction >= 0) {
        const [first, ...rest] = prev;
        return [...rest, first];
      }
      const last = prev[prev.length - 1];
      return [last, ...prev.slice(0, -1)];
    });
  };

  return (
    <div className={`relative mx-auto flex w-full max-w-3xl items-center justify-center gap-4 md:gap-8 ${className}`}>
      <CircleArrowButton
        direction="left"
        ariaLabel="Anterior"
        onClick={() => cycle(-1)}
        className="hidden md:block shrink-0"
      />

      <div className="relative flex h-[470px] w-full max-w-md items-start justify-center">
        {cards.map((member, index) => (
          <Card
            key={`${member.name}-${index}`}
            member={member}
            index={index}
            total={cards.length}
            onCycle={cycle}
          />
        ))}
        <p className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.24em] text-white/35">
          Arrastrá
        </p>
      </div>

      <CircleArrowButton
        direction="right"
        ariaLabel="Siguiente"
        onClick={() => cycle(1)}
        className="hidden md:block shrink-0"
      />
    </div>
  );
}
