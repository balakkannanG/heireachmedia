"use client";

import { useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PreloaderCompleteContext } from "@/lib/hooks/usePreloader";
import {
  addServiceCardRevealSequence,
  setInitialServiceCardState,
} from "@/lib/ui/animation/service-card-reveal-timeline";

gsap.registerPlugin(ScrollTrigger);

const pinTopOffset = 80;

export default function PinnedServiceReveal({
  children,
}: {
  children: ReactNode;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const preloaderComplete = useContext(PreloaderCompleteContext);
  const [sectionName, setSectionName] = useState("DIGITAL MARKETING");

  useEffect(() => {
    const section = sectionRef.current;
    const heading = section?.querySelector<HTMLElement>(
      "[data-service-heading]",
    );
    if (!heading) return;

    const updateSectionName = () => {
      const name = heading.getAttribute("aria-label") || heading.textContent;
      if (name?.trim()) setSectionName(name.trim().toUpperCase());
    };

    updateSectionName();
    const observer = new MutationObserver(updateSectionName);
    observer.observe(heading, {
      attributes: true,
      attributeFilter: ["aria-label"],
      childList: true,
      characterData: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!preloaderComplete || !sectionRef.current) return;

    const context = gsap.context(() => {
      const heading = sectionRef.current?.querySelector<HTMLElement>(
        "[data-service-heading]",
      );
      const largeMarquee = sectionRef.current?.querySelector<HTMLElement>(
        "[data-service-marquee-large]",
      );
      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-service-card]",
        sectionRef.current,
      );
      const headingCharacters = heading
        ? gsap.utils.toArray<HTMLElement>(
            "[data-service-heading-char]",
            heading,
          )
        : [];

      if (heading) {
        const headingTop = heading.getBoundingClientRect().top;
        gsap.set(heading, {
          y: () =>
            (window.innerHeight - heading.offsetHeight) / 2 - headingTop,
          scale: 1.2,
          transformOrigin: "center center",
        });
      }

      if (headingCharacters.length > 0) {
        gsap.from(headingCharacters, {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.045,
          ease: "power3.out",
        });
      }

      setInitialServiceCardState(cards, window.innerHeight);

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: `top top+=${pinTopOffset}`,
          end: () => `+=${cards.length * window.innerHeight * 1.1}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      if (heading) {
        timeline.to(heading, {
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
        });
      }

      if (largeMarquee) {
        timeline.to(
          largeMarquee,
          {
            top: () =>
              window.matchMedia("(min-width: 768px)").matches ? "30%" : "8%",
            duration: 0.8,
            ease: "power3.out",
          },
          0,
        );
      }

      addServiceCardRevealSequence(timeline, cards);
    }, sectionRef);

    return () => context.revert();
  }, [preloaderComplete]);

  return (
    <div
      ref={sectionRef}
      data-service-reveal-section
      className="relative h-[calc(100svh-80px)] w-full "
    >
      <div className="service-marquee" aria-hidden="true">
        <div
          data-service-marquee-large
          className="service-marquee-row service-marquee-row--large"
        >
          <div className="service-marquee-track service-marquee-track--large">
            {[0, 1].map((group) => (
              <div className="service-marquee-group" key={group}>
                {Array.from({ length: 4 }, (_, index) => (
                  <span className="service-marquee-copy font-amazingSlab" key={index}>
                    HEIREACH MEDIA {sectionName}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="service-marquee-row service-marquee-row--medium ">
          <div className="service-marquee-track service-marquee-track--medium">
            {[0, 1].map((group) => (
              <div className="service-marquee-group" key={group}>
                {Array.from({ length: 4 }, (_, index) => (
                  <span className="service-marquee-copy font-amazingSlab" key={index}>
                    HEIREACH MEDIA {sectionName}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="relative h-full w-full overflow-hidden">
        {children}
      </div>
    </div>
  );
}
