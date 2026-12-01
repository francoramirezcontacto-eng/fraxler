import { useEffect, useRef } from "react";

type Variant = "circuits" | "dots" | "waves";

const circuits = Array.from({ length: 18 }, (_, i) => {
  const x = (i * 173) % 1440;
  const y = 30 + ((i * 97) % 530);
  return `M ${x - 250} ${y} H ${x} V ${y + 50 + (i % 4) * 25} H ${x + 110} V ${y - 60} H ${x + 410}`;
});
const waves = Array.from({ length: 24 }, (_, i) => {
  const y = 180 + i * 9;
  return `M -100 ${y} C 240 ${y - 230}, 390 ${y + 260}, 720 ${y + 40} S 1190 ${y - 160}, 1540 ${y + 140}`;
});

export function TechBackground({ variant }: { variant: Variant }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const layer = ref.current;
    const section = layer?.parentElement;
    if (!layer || !section) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let frame = 0;
    let x = 0, y = 0;
    const sync = () => {
      layer.dataset["running"] = String(inView && !document.hidden && !reduced.matches);
      if (reduced.matches) layer.style.setProperty("--pointer-opacity", "0");
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? false;
      sync();
    });
    observer.observe(section);
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || reduced.matches) return;
      const bounds = section.getBoundingClientRect();
      x = event.clientX - bounds.left;
      y = event.clientY - bounds.top;
      if (!frame) frame = requestAnimationFrame(() => {
        layer.style.setProperty("--pointer-x", `${x}px`);
        layer.style.setProperty("--pointer-y", `${y}px`);
        layer.style.setProperty("--pointer-opacity", "1");
        frame = 0;
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame); frame = 0;
      layer.style.setProperty("--pointer-opacity", "0");
    };
    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  const paths = variant === "waves" ? waves : circuits;
  return (
    <div ref={ref} className={`tech-background tech-background--${variant}`} aria-hidden="true" data-running="false">
      {variant === "dots" ? (
        <><div className="tech-dots" /><div className="tech-dots tech-dots--lit" /></>
      ) : (
        <svg viewBox="0 0 1440 650" preserveAspectRatio="xMidYMid slice" fill="none" className="tech-lines">
          {paths.map((d, i) => (
            <g key={i}>
              <path d={d} className="tech-track" strokeWidth={variant === "waves" ? 1 : 0.8} />
              <path d={d} pathLength={1000} className="tech-pulse" style={{ animationDelay: `${-i * 1.7}s`, animationDuration: `${18 + i % 7}s` }} />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
