"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type ScrollDirection = "up" | "down";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

type RevealState = {
  visible: boolean;
  direction: ScrollDirection;
};

export default function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const lastScrollYRef = useRef(0);
  const scrollDirectionRef = useRef<ScrollDirection>("down");
  const stateRef = useRef<RevealState>({ visible: false, direction: "down" });
  const [state, setState] = useState<RevealState>(stateRef.current);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const reducedState: RevealState = { visible: true, direction: "down" };
      stateRef.current = reducedState;
      setState(reducedState);
      return;
    }

    lastScrollYRef.current = window.scrollY;

    const update = () => {
      const rect = node.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const edge = Math.min(72, Math.max(24, viewportHeight * 0.07));

      const visible = rect.bottom > edge && rect.top < viewportHeight - edge;
      let direction = scrollDirectionRef.current;

      // Simpan arah tempat elemen berada ketika sudah keluar viewport.
      // Dengan begitu elemen dapat masuk lagi dari arah yang benar saat user
      // scroll kembali ke atas maupun ke bawah.
      if (!visible) {
        if (rect.bottom <= edge) direction = "up";
        if (rect.top >= viewportHeight - edge) direction = "down";
      }

      const previous = stateRef.current;
      if (previous.visible !== visible || previous.direction !== direction) {
        const nextState = { visible, direction };
        stateRef.current = nextState;
        setState(nextState);
      }

      frameRef.current = null;
    };

    const requestUpdate = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(update);
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollYRef.current;

      if (Math.abs(delta) > 2) {
        scrollDirectionRef.current = delta > 0 ? "down" : "up";
        lastScrollYRef.current = currentScrollY;
      }

      requestUpdate();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("orientationchange", requestUpdate);
    requestUpdate();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("orientationchange", requestUpdate);

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "reveal",
        state.visible
          ? "reveal-visible"
          : state.direction === "up"
            ? "reveal-hidden-from-top"
            : "reveal-hidden-from-bottom",
        className,
      )}
      style={{ transitionDelay: state.visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
