"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import { getExpandedServiceCardHeight } from "./service-card-hover-animation";

interface ServiceJsonCard {
  title: string;
  description: string;
  longDescription: string;
  image: string;
}

const apply3DFont = (content: string) =>
  content.replace(/\b3D\b/g, '<span class="font-rockwellNova">3D</span>');

function ServiceCard({
  card,
  index,
  stacked,
  centered,
  isMobileViewport,
  touchExpandedOverride,
  onTouchToggle,
}: {
  card: ServiceJsonCard;
  index: number;
  stacked: boolean;
  centered: boolean;
  isMobileViewport: boolean;
  touchExpandedOverride: boolean | null;
  onTouchToggle: () => void;
}) {
  const articleRef = useRef<HTMLElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const descriptionViewportRef = useRef<HTMLDivElement>(null);
  const shortDescriptionRef = useRef<HTMLParagraphElement>(null);
  const longDescriptionRef = useRef<HTMLParagraphElement>(null);
  const previousExpandedRef = useRef(false);
  const isMobileViewportRef = useRef(isMobileViewport);
  const stackedRef = useRef(stacked);
  const [isHovered, setIsHovered] = useState(false);
  const isExpanded =
    isHovered || (touchExpandedOverride ?? centered);
  isMobileViewportRef.current = isMobileViewport;
  stackedRef.current = stacked;

  useLayoutEffect(() => {
    const descriptionViewport = descriptionViewportRef.current;
    const shortDescription = shortDescriptionRef.current;
    const longDescription = longDescriptionRef.current;
    if (!descriptionViewport || !shortDescription || !longDescription) return;

    descriptionViewport.style.height = `${shortDescription.offsetHeight}px`;
    gsap.set(shortDescription, {
      autoAlpha: 1,
      clipPath: "inset(0% 0 0 0)",
      y: 0,
    });
    gsap.set(longDescription, {
      autoAlpha: 0,
      clipPath: "inset(100% 0 0 0)",
      y: 24,
    });
  }, []);

  useLayoutEffect(() => {
    if (previousExpandedRef.current === isExpanded) return;
    previousExpandedRef.current = isExpanded;

    const article = articleRef.current;
    const shell = shellRef.current;
    const image = imageRef.current;
    const panel = panelRef.current;
    const descriptionViewport = descriptionViewportRef.current;
    const shortDescription = shortDescriptionRef.current;
    const longDescription = longDescriptionRef.current;
    if (
      !article ||
      !shell ||
      !image ||
      !panel ||
      !descriptionViewport ||
      !shortDescription ||
      !longDescription
    ) {
      return;
    }

    const collapsedCardHeight = article.clientHeight;
    const shortDescriptionHeight = shortDescription.offsetHeight;
    const longDescriptionHeight = longDescription.offsetHeight;
    const currentDescriptionHeight = descriptionViewport.getBoundingClientRect().height;
    const panelContentHeight = Math.max(
      0,
      panel.scrollHeight - currentDescriptionHeight,
    );
    const collapsedImageHeight = Math.max(
      0,
      collapsedCardHeight - panelContentHeight - shortDescriptionHeight,
    );
    const expandedCardHeight = getExpandedServiceCardHeight(
      collapsedCardHeight,
      shortDescriptionHeight,
      longDescriptionHeight,
    );
    const currentImageHeight = image.getBoundingClientRect().height;
    const targetImageHeight = isExpanded
      ? collapsedImageHeight
      : Math.max(
          0,
          collapsedCardHeight - panelContentHeight - shortDescriptionHeight,
        );
    const mobileShift = (() => {
      if (!isMobileViewportRef.current || !isExpanded) return 0;
      const top =
        shell.getBoundingClientRect().top -
        Number(gsap.getProperty(shell, "y"));
      const bottom = top + expandedCardHeight;
      if (bottom > window.innerHeight - 16) {
        return window.innerHeight - 16 - bottom;
      }
      if (top < 16) return 16 - top;
      return 0;
    })();

    gsap.set(image, {
      flex: "0 0 auto",
      height: `${currentImageHeight}px`,
    });

    const timeline = gsap.timeline({
      defaults: { duration: 0.48, ease: "power2.inOut" },
      onComplete: () => {
        if (isExpanded) return;
        gsap.set(shell, { clearProps: "height,transform" });
        gsap.set(image, { clearProps: "height,flex" });
      },
    });

    timeline
      .to(
        shell,
        {
          height: isExpanded ? expandedCardHeight : collapsedCardHeight,
          y: isExpanded ? mobileShift : 0,
        },
        0,
      )
      .to(
        descriptionViewport,
        {
          height: isExpanded
            ? longDescriptionHeight
            : shortDescriptionHeight,
        },
        0,
      )
      .to(
        image,
        { height: targetImageHeight },
        0,
      )
      .to(
        shell,
        { scale: !stackedRef.current && isExpanded ? 1.06 : 1 },
        0,
      )
      .to(
        longDescription,
        {
          autoAlpha: isExpanded ? 1 : 0,
          clipPath: isExpanded
            ? "inset(0% 0 0 0)"
            : "inset(100% 0 0 0)",
          y: isExpanded ? 0 : 24,
        },
        0,
      )
      .to(
        shortDescription,
        {
          autoAlpha: isExpanded ? 0 : 1,
          clipPath: isExpanded
            ? "inset(0 0 100% 0)"
            : "inset(0% 0 0 0)",
          y: isExpanded ? -12 : 0,
        },
        0,
      );

    return () => {
      timeline.kill();
    };
  }, [isExpanded]);

  return (
    <article
      ref={articleRef}
      key={card.title}
      data-service-card
      onMouseEnter={() => {
        if (
          window.matchMedia("(min-width: 768px) and (hover: hover)").matches
        ) {
          setIsHovered(true);
        }
      }}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => {
        if (window.matchMedia("(hover: none), (pointer: coarse)").matches) {
          onTouchToggle();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (window.matchMedia("(hover: none), (pointer: coarse)").matches) {
            onTouchToggle();
          }
        }
      }}
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      style={stacked ? { zIndex: index + 1 } : undefined}
      className={`${
        stacked
          ? "absolute inset-0 mt-0 overflow-visible opacity-0 sm:mt-10"
          : "relative h-[min(58svh,620px)] min-h-[300px] w-full overflow-visible sm:min-h-[380px] sm:w-[min(500px,calc(50vw-2rem))] lg:min-h-[440px]"
      }`}
    >
      <div
        ref={shellRef}
        className="service-card-shell relative flex h-full w-full flex-col overflow-hidden rounded-[22px] bg-primary_text shadow-[0_18px_50px_rgba(0,0,0,0.2)]"
      >
        <div
          ref={imageRef}
          className="relative min-h-0 flex-1 overflow-hidden bg-[#111827]"
        >
          <Image
            src={card.image}
            alt={card.title}
            loading={stacked ? "eager" : "lazy"}
            fill
            sizes={
              stacked
                ? "(max-width: 640px) 100vw, 600px"
                : "(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 500px"
            }
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
        </div>
        <div
          ref={panelRef}
          data-service-card-content
          className={`relative z-10 flex shrink-0 flex-col justify-start overflow-hidden ${
            stacked
              ? "bg-primary_text px-3 py-2 sm:px-4 sm:py-2 md:px-4 md:py-3"
              : "bg-transparent px-3 py-3 sm:px-6 sm:py-4 md:px-10"
          }`}
        >
          <h3 className="mb-1 text-base font-bold uppercase leading-tight font-amazingSlab text-white sm:text-xl md:text-2xl">
            {card.title.split(/(3D)/g).map((part, partIndex) =>
              part === "3D" ? (
                <span key={partIndex} className="font-rockwellNova">
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </h3>
          <div
            ref={descriptionViewportRef}
            data-service-card-description
            className="relative w-full overflow-hidden"
          >
            <p
              ref={shortDescriptionRef}
              data-service-short
              aria-hidden={isExpanded}
              className={`absolute left-0 top-0 w-full text-xs leading-4 text-white/85 sm:text-sm sm:leading-6 font-amazingSlab md:text-sm md:leading-5 ${
                stacked ? "line-clamp-3 md:line-clamp-none" : "line-clamp-3"
              }`}
              dangerouslySetInnerHTML={{ __html: apply3DFont(card.description) }}
            />
            <p
              ref={longDescriptionRef}
              data-service-long
              aria-hidden={!isExpanded}
              className="absolute left-0 top-0 w-full text-xs leading-4 text-white/85 sm:text-sm sm:leading-6 font-amazingSlab md:text-sm md:leading-5"
              dangerouslySetInnerHTML={{ __html: apply3DFont(card.longDescription) }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ServiceContainerRow({
  serviceContent,
  stacked = false,
}: {
  serviceContent: ServiceJsonCard[];
  stacked?: boolean;
}) {
  const [centeredCardIndex, setCenteredCardIndex] = useState<number | null>(
    null,
  );
  const [touchOverrideIndex, setTouchOverrideIndex] = useState<number | null>(
    null,
  );
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const updateViewport = () => setIsMobileViewport(mobileQuery.matches);

    updateViewport();
    mobileQuery.addEventListener("change", updateViewport);
    return () => mobileQuery.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    if (!stacked || !containerRef.current) return;

    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const cards = Array.from(
      containerRef.current.querySelectorAll<HTMLElement>("[data-service-card]"),
    );
    let frame = 0;
    let pendingIndex: number | null = null;
    let expandTimeout: ReturnType<typeof setTimeout> | null = null;

    const updateCenteredCard = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!mobileQuery.matches) {
          if (expandTimeout) clearTimeout(expandTimeout);
          pendingIndex = null;
          setCenteredCardIndex(null);
          return;
        }

        const viewportCenter = window.innerHeight / 2;
        const centerThreshold = window.innerHeight * 0.3;
        const centeredCard = [...cards].reverse().find((card) => {
          const style = window.getComputedStyle(card);
          if (style.visibility === "hidden" || Number(style.opacity) < 0.5) {
            return false;
          }

          const bounds = card.getBoundingClientRect();
          const cardCenter = bounds.top + bounds.height / 2;
          return (
            bounds.bottom > 0 &&
            bounds.top < window.innerHeight &&
            Math.abs(cardCenter - viewportCenter) <= centerThreshold
          );
        });

        const nextIndex = centeredCard ? cards.indexOf(centeredCard) : null;
        if (nextIndex === pendingIndex) return;

        if (expandTimeout) clearTimeout(expandTimeout);
        pendingIndex = nextIndex;
        setCenteredCardIndex(null);
        if (nextIndex === null) {
          return;
        }

        expandTimeout = setTimeout(() => {
          setCenteredCardIndex(nextIndex);
        }, 1500);
      });
    };

    updateCenteredCard();
    window.addEventListener("scroll", updateCenteredCard, { passive: true });
    window.addEventListener("resize", updateCenteredCard);
    mobileQuery.addEventListener("change", updateCenteredCard);

    return () => {
      cancelAnimationFrame(frame);
      if (expandTimeout) clearTimeout(expandTimeout);
      window.removeEventListener("scroll", updateCenteredCard);
      window.removeEventListener("resize", updateCenteredCard);
      mobileQuery.removeEventListener("change", updateCenteredCard);
    };
  }, [stacked]);

  return (
    <div
      ref={containerRef}
      className={
        stacked
          ? "relative mx-auto h-[min(58svh,620px)] min-h-[280px] w-full max-w-[600px] sm:min-h-[380px] lg:min-h-[440px]"
          : "flex w-full flex-row flex-wrap justify-center gap-4 sm:gap-6"
      }
    >
      {serviceContent.map((card, index) => (
        <ServiceCard
          key={card.title}
          card={card}
          index={index}
          stacked={stacked}
          centered={centeredCardIndex === index}
          isMobileViewport={isMobileViewport}
          touchExpandedOverride={
            touchOverrideIndex === null
              ? null
              : touchOverrideIndex === index
          }
          onTouchToggle={() => {
            setTouchOverrideIndex((current) =>
              current === index ? -1 : index,
            );
          }}
        />
      ))}
    </div>
  );
}
