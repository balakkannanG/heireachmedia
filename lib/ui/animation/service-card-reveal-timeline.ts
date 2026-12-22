import gsapInstance from "gsap";
import type { gsap } from "gsap";

export function setInitialServiceCardState(
  cards: HTMLElement[],
  viewportHeight: number,
) {
  gsapInstance.set(cards, {
    autoAlpha: 0,
    y: viewportHeight * 1.1,
    scale: 0.5,
  });
}

export function addServiceCardRevealSequence(
  timeline: gsap.core.Timeline,
  cards: HTMLElement[],
) {
  cards.forEach((card, index) => {
    timeline.set(card, { zIndex: index + 1 });
    timeline.to(card, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: "power3.out",
    });

    if (index < cards.length - 1) {
      timeline.to({}, { duration: 0.45 });
    }
  });
}
