
import React, { useEffect, useRef } from "react";

function CursorEffects() {
  const glowRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    const trail = trailRef.current;

    const supportsPointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!glow || !trail || !supportsPointer || reducedMotion) {
      return undefined;
    }

    let lastX = null;
    let lastY = null;
    let lastSpawnTime = 0;

    const moveGlow = (event) => {
      if (event.pointerType !== "mouse") return;

      glow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      glow.classList.add("is-active");

      const now = performance.now();

      const distance = lastX === null
        ? Infinity
        : Math.hypot(event.clientX - lastX, event.clientY - lastY);

      if (now - lastSpawnTime < 55 || distance < 18) return;

      const bean = document.createElement("span");

      bean.className = "cursor-bean";
      bean.style.left = `${event.clientX}px`;
      bean.style.top = `${event.clientY}px`;

      bean.style.setProperty(
        "--bean-angle",
        `${Math.random() * 100 - 50}deg`
      );

      bean.addEventListener(
        "animationend",
        () => bean.remove(),
        { once: true }
      );

      trail.appendChild(bean);

      if (trail.childElementCount > 18) {
        trail.firstElementChild.remove();
      }

      lastX = event.clientX;
      lastY = event.clientY;
      lastSpawnTime = now;
    };

    const hideGlow = () => {
      glow.classList.remove("is-active");
      lastX = null;
      lastY = null;
    };

    window.addEventListener("pointermove", moveGlow, {
      passive: true
    });

    window.addEventListener("pointerleave", hideGlow);

    return () => {
      window.removeEventListener("pointermove", moveGlow);
      window.removeEventListener("pointerleave", hideGlow);
    };
  }, []);

  return (
    <div
      className="cursor-effects"
      ref={trailRef}
      aria-hidden="true"
    >
      <div className="cursor-glow" ref={glowRef} />
    </div>
  );
}

export default CursorEffects;
