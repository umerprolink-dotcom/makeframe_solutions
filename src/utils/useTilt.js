import { useCallback } from "react";
import { gsap, prefersReducedMotion } from "./gsapSetup";

export default function useTilt(strength = 10) {
  const onMouseMove = useCallback(
    (e) => {
      if (prefersReducedMotion) return;
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(el, {
        rotationX: -py * strength,
        rotationY: px * strength,
        scale: 1.025,
        transformPerspective: 900,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
    [strength]
  );

  const onMouseLeave = useCallback((e) => {
    gsap.to(e.currentTarget, {
      rotationX: 0,
      rotationY: 0,
      scale: 1,
      duration: 0.55,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, []);

  return { onMouseMove, onMouseLeave };
}
