"use client";

import {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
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
  sectionName,
}: {
  children: ReactNode;
  sectionName: string;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const preloaderComplete = useContext(PreloaderCompleteContext);
  const normalizedSectionName = sectionName.trim().toUpperCase();
  const [marqueeSectionName, setMarqueeSectionName] = useState(
    normalizedSectionName,
  );
  const [isMarqueeVisible, setIsMarqueeVisible] = useState(true);

  useEffect(() => {
    if (marqueeSectionName === normalizedSectionName) return;

    setIsMarqueeVisible(false);
    const timeout = window.setTimeout(() => {
      setMarqueeSectionName(normalizedSectionName);
      setIsMarqueeVisible(true);
    }, 250);

    return () => window.clearTimeout(timeout);
  }, [marqueeSectionName, normalizedSectionName]);

  useLayoutEffect(() => {
    if (!preloaderComplete || !sectionRef.current) return;

    const context = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;

      const heading = section.querySelector<HTMLElement>(
        "[data-service-heading]",
      );
      const largeMarquee = section.querySelector<HTMLElement>(
        "[data-service-marquee-large]",
      );
      const largeMarqueeTrack = section.querySelector<HTMLElement>(
        ".service-marquee-track--large",
      );
      const mediumMarqueeTrack = section.querySelector<HTMLElement>(
        ".service-marquee-track--medium",
      );
      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-service-card]",
        section,
      );
      const headingCharacters = heading
        ? gsap.utils.toArray<HTMLElement>(
            "[data-service-heading-char]",
            heading,
          )
        : [];

      setInitialServiceCardState(cards, window.innerHeight);

      if (largeMarqueeTrack) {
        gsap.fromTo(
          largeMarqueeTrack,
          { xPercent: 0 },
          { xPercent: -50, duration: 58, ease: "none", repeat: -1 },
        );
      }

      if (mediumMarqueeTrack) {
        gsap.fromTo(
          mediumMarqueeTrack,
          { xPercent: 0 },
          { xPercent: -50, duration: 56, ease: "none", repeat: -1 },
        );
      }

      const createScrollTimeline = () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: `top top+=${pinTopOffset}`,
            end: () => `+=${cards.length * window.innerHeight * 1.1}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        if (heading) {
          timeline.fromTo(
                heading,
                {
                  top: "40%",
                  yPercent: -50,
                  scale: 1.2,
                  transformOrigin: "center center",
                },
                {
                  top: () =>
                    window.matchMedia("(min-width: 640px)").matches
                      ? "2.5rem"
                      : "1.5rem",
                  yPercent: 0,
                  scale: 1,
                  duration: 0.8,
                  ease: "power3.out",
                },
                0,
          );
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
      };

      if (heading) {
        gsap.set(heading, {
          yPercent: -50,
          scale: 1.2,
          transformOrigin: "center center",
        });

        const introTimeline = gsap.timeline({
          onComplete: () => context.add(createScrollTimeline),
        });

        if (headingCharacters.length > 0) {
          const charactersInVisualOrder = [...headingCharacters].sort(
            (first, second) => {
              const firstBounds = first.getBoundingClientRect();
              const secondBounds = second.getBoundingClientRect();
              const rowDifference =
                Math.round(firstBounds.top) - Math.round(secondBounds.top);

              return rowDifference || firstBounds.left - secondBounds.left;
            },
          );

          introTimeline.fromTo(
            charactersInVisualOrder,
            {
              x: 50,
              opacity: 0,
            },
            {
              x: 0,
              opacity: 1,
              duration: 0.45,
              stagger: { each: 0.04, from: "start" },
              ease: "power2.out",
            },
          );
        }
      } else {
        createScrollTimeline();
      }
    }, sectionRef);

    return () => context.revert();
  }, [preloaderComplete]);

  return (
    <div
      ref={sectionRef}
      data-service-reveal-section
      className="relative h-[calc(100svh-80px)] w-full  "
    >
      <div
        className="service-marquee"
        aria-hidden="true"
        style={{
          opacity: isMarqueeVisible ? 1 : 0,
          transition: "opacity 250ms ease-in-out",
        }}
      >
        <div
          data-service-marquee-large
          className="service-marquee-row service-marquee-row--large"
        >
          <div
            className="service-marquee-track service-marquee-track--large"
          >
            {[0, 1].map((group) => (
              <div className="service-marquee-group" key={group}>
                {Array.from({ length: 4 }, (_, index) => (
                  <span className="service-marquee-copy font-amazingSlab" key={index}>
                    HEIREACH MEDIA {marqueeSectionName}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="service-marquee-row service-marquee-row--medium ">
          <div
            className="service-marquee-track service-marquee-track--medium"
          >
            {[0, 1].map((group) => (
              <div className="service-marquee-group" key={group}>
                {Array.from({ length: 4 }, (_, index) => (
                  <span className="service-marquee-copy font-amazingSlab" key={index}>
                    HEIREACH MEDIA {marqueeSectionName}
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
