import { useEffect, useRef } from "react";
import gsap from "gsap";

export const useGsapButtonAnimation = () => {
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!buttonRef.current) return;

    const button = buttonRef.current;
    const borderLayer = button.querySelector(
      ".animated-border-layer"
    ) as HTMLElement;
    const mainLink = button.querySelector(".main-button-link") as HTMLElement;

    // Initial state
    gsap.set(mainLink, {
      x: 0,
      y: 0,
      scale: 1,
    });

    gsap.set(borderLayer, {
      x: 0,
      y: 0,
      opacity: 0,
    });

    // Hover animations
    const handleMouseEnter = () => {
      gsap.to(mainLink, {
        x: 3,
        y: -3,
        scale: 1.03,
        duration: 0.2,
        ease: "power2.inOut",
      });

      gsap.to(borderLayer, {
        x: -4,
        y: 4,
        opacity: 1,
        duration: 0.2,
        ease: "power2.inOut",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(mainLink, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.2,
        ease: "power2.inOut",
      });

      gsap.to(borderLayer, {
        x: 0,
        y: 0,
        opacity: 0,
        duration: 0.2,
        ease: "power2.inOut",
      });
    };

    button.addEventListener("mouseenter", handleMouseEnter);
    button.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      button.removeEventListener("mouseenter", handleMouseEnter);
      button.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return buttonRef;
};
