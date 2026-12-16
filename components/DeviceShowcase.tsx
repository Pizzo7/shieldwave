"use client";

import { useEffect, useRef } from "react";
import LoopVideo from "./LoopVideo";

/**
 * Laptop (live camera wall) with a phone (door access) overlapping its corner.
 * Both float gently and tilt in 3D as the mouse moves. Plain HTML, CSS and two
 * short videos: no 3D library. With "reduce motion" there is no float or tilt.
 */
export default function DeviceShowcase() {
  const tilt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tilt.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      el.style.transform = `rotateX(${(-cy * 6).toFixed(2)}deg) rotateY(${(cx * 9).toFixed(2)}deg)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="devices fade-up" style={{ ["--d" as string]: "200ms" }} role="img" aria-label="A laptop showing a wall of security cameras, next to a phone showing a door unlocking with a fingerprint.">
      <div ref={tilt} className="devices-inner">
        <div className="float">
          <div className="laptop-lid">
            <span className="laptop-cam" />
            <div className="laptop-screen"><LoopVideo name="hero-wall" /></div>
          </div>
          <div className="laptop-base"><span /></div>
        </div>
        <div className="phone">
          <div className="float slow">
            <div className="phone-body">
              <div className="phone-screen">
                <span className="phone-notch" />
                <LoopVideo name="hero-door" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
