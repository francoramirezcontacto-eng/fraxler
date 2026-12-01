import { useEffect, useRef } from "react";

/** Decorative network: no React updates per frame, paused when outside the viewport. */
export function NeuralBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, frame = 0, time = 0, last = 0;
    let visible = true;
    let points: { x: number; y: number; phase: number; depth: number }[] = [];
    const pointer = { x: -1000, y: -1000 };

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      const nodes = points.map((p) => {
        let x = p.x + Math.sin(time * 0.3 + p.phase) * 16;
        let y = p.y + Math.cos(time * 0.24 + p.phase) * 18;
        const distance = Math.hypot(x - pointer.x, y - pointer.y);
        const light = reduced.matches ? 0 : Math.max(0, 1 - distance / 240);
        if (distance > 1) {
          x += (pointer.x - x) / distance * light * 22;
          y += (pointer.y - y) / distance * light * 22;
        }
        return { x, y, light, depth: p.depth };
      });
      const reach = width < 640 ? 170 : 260;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]!;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]!;
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          const connectionReach = reach * (0.65 + (a.depth + b.depth) * 0.25);
          if (distance > connectionReach) continue;
          const light = Math.max(a.light, b.light);
          ctx!.strokeStyle = `rgba(46, 164, 255, ${(1 - distance / connectionReach) * (0.3 + light * 0.65)})`;
          ctx!.lineWidth = light > 0.3 ? 1.2 : 0.7;
          ctx!.beginPath(); ctx!.moveTo(a.x, a.y); ctx!.lineTo(b.x, b.y); ctx!.stroke();
        }
        ctx!.fillStyle = `rgba(88, 190, 255, ${0.2 + a.depth * 0.3 + a.light * 0.5})`;
        ctx!.shadowColor = "#239fff";
        ctx!.shadowBlur = 4 + a.light * 16;
        ctx!.beginPath(); ctx!.arc(a.x, a.y, 0.8 + a.depth * 1.5 + a.light * 2, 0, Math.PI * 2); ctx!.fill();
        ctx!.shadowBlur = 0;
      }
    }

    function tick(now: number) {
      if (now - last >= 32) {
        time += Math.min((now - last) / 1000, 0.05);
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = performance.now();
      draw();
      if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(tick);
    }
    function resize() {
      width = host!.clientWidth; height = host!.clientHeight;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas!.width = width * ratio; canvas!.height = height * ratio;
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(width < 640 ? 60 : 210, Math.floor(width * height / 4600));
      // Seeded randomness avoids lattice patterns and stays stable on resize.
      let seed = 7183;
      const random = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      const clusters = Array.from({ length: 7 }, () => ({
        x: random(), y: random(),
      }));
      points = Array.from({ length: count }, (_, i) => {
        const cluster = clusters[i % clusters.length]!;
        const angle = random() * Math.PI * 2;
        const radius = Math.sqrt(random());
        // Mix loose clusters with scattered nodes to create gaps and long bridges.
        const clustered = random() < 0.6;
        const x = clustered ? cluster.x + Math.cos(angle) * radius * 0.24 : random();
        const y = clustered ? cluster.y + Math.sin(angle) * radius * 0.35 : random();
        return {
          x: ((x + 1) % 1) * (width + 60) - 30,
          y: ((y + 1) % 1) * (height + 60) - 30,
          phase: random() * Math.PI * 2,
          depth: random(),
        };
      });
      draw();
    }
    function move(event: PointerEvent) {
      if (event.pointerType === "touch" || reduced.matches) return;
      const rect = host!.getBoundingClientRect();
      pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top;
    }
    function leave() { pointer.x = -1000; pointer.y = -1000; }
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry?.isIntersecting ?? false; sync(); });
    intersection.observe(host);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    resize(); sync();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect(); intersection.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}
