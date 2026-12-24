"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";

type Faq = { question: string; answer: string };

const PILL_ACTIVE_WIDTH = 320;       // px, pill width when active (desktop)
const PILL_INACTIVE_BG = "#010101";
const PILL_ACTIVE_BG = "#0066ee";

export default function FrequentlyAskedQuestions() {
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const tlsRef = useRef<gsap.core.Timeline[]>([]);
  const isDesktopRef = useRef<boolean>(true);

  const faqs: Faq[] = [
    {
      question: " How do you measure the success of a marketing campaign?",
      answer:
        "We measure success through meaningful metrics like qualified leads, organic traffic, keyword rankings, conversions, and ROI. Our SEO and performance marketing strategies are continuously optimized to drive measurable, long-term growth.",
    },
    {
      question:
        "How do you ensure the best return on investment (ROI)?",
      answer:
        "Every campaign is driven by market research, audience insights, SEO, content marketing, and performance marketing. We continuously optimize strategies to increase organic traffic, lead generation, conversions, and ROI.",
    },
    {
      question: "How long does it take to see results?",
      answer:
        "The timeline depends on your goals and the Digital Marketing Services you choose. SEO Services and Content Marketing deliver sustainable long-term growth, while Google Ads and Performance Marketing generate faster results with measurable ROI.",
    }, 
     {
      question: " Why should I choose Heireach Media as my digital marketing partner?",
      answer:
        "We don't just provide Digital Marketing Services—we create data-driven growth strategies that deliver measurable results. Our expertise in SEO Services, Performance Marketing, Branding, and Content Marketing helps increase leads, online visibility, and long-term ROI.",
    },  
    {
      question: "How can AI videos improve my brand visibility online?",
      answer:
        "AI Videos help increase brand visibility, capture attention, and engage audiences across digital platforms. With a smart AI Video Marketing strategy, they drive website traffic, social media engagement, and business growth.",
    },  
    {
      question: "What is the best way to do WhatsApp Marketing?",
      answer:
        "WhatsApp Marketing uses personalized messaging and audience segmentation to engage customers effectively. Bulk WhatsApp Messages help boost customer engagement, increase sales, improve retention, and maximize marketing ROI.",
    },  
    {
      question: "Can SEO really improve my Google rankings?",
      answer:
        "Absolutely. Search Engine Optimization (SEO) improves your website's visibility, helping it rank higher in Google Search Results, drive organic traffic, increase website visitors, and build long-term online authority and credibility.",
    }, 
     {
      question: "Why is Search Engine Optimization (SEO) important for any business?",
      answer:
        "SEO Digital Marketing improves online visibility, helps your website rank higher on Google, drives organic traffic, and generates quality leads. A strong SEO strategy builds credibility, increases conversions, and delivers sustainable long-term growth.",
    }, 
     {
      question: "What are the latest digital marketing trends businesses should follow?",
      answer:
        "The latest Digital Marketing Trends include AI-Powered Marketing, SEO, Local SEO, Google Ads, Performance Marketing, Content Marketing, Video Marketing, and AEO. These strategies improve online visibility, generate quality leads, and drive sustainable growth.",
    }, 
     {
      question: "How can WhatsApp broadcasts improve customer engagement?",
      answer:
        "WhatsApp Broadcasts help businesses engage customers with personalized campaigns and promotions. A WhatsApp Bulk Message Sender boosts customer engagement, generates quality leads, and increases sales.",
    },
  ];

  // Build one paused timeline per item (desktop flow)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (ctx) => {
        const { isDesktop } = ctx.conditions as { isDesktop: boolean };
        isDesktopRef.current = isDesktop;

        // reset any previous timelines
        tlsRef.current.forEach((t) => t.kill());
        tlsRef.current = [];

        faqs.forEach((_, i) => {
          const pill = pillRefs.current[i];
          const card = cardRefs.current[i];
          const content = contentRefs.current[i];
          if (!pill || !card || !content) return;

          // --- INITIAL (inactive) STATE ---
          gsap.set(pill, {
            width: "100%",
            backgroundColor: PILL_INACTIVE_BG,
          
          });
          gsap.set(card, {
            opacity: 0,
            scaleX: isDesktop ? 0.4 : 1,
            scaleY: 1,
            maxHeight: isDesktop ? "none" : 0,
            paddingTop: isDesktop ? 24 : 0,
            paddingBottom: isDesktop ? 24 : 0,
            paddingLeft: isDesktop ? 100 : 20,
            paddingRight: isDesktop ? 50 : 20,
            transformOrigin: "left center",
            pointerEvents: "none",
            overflow: "hidden",
          });
          gsap.set(content, { opacity: 0, x: isDesktop ? 20 : 0, y: isDesktop ? 0 : 10 });

          // --- TIMELINE ---
          const tl = gsap.timeline({ paused: true });

          // Phase 1 — pill shifts vertically depending on screen size
          tl.to(
            pill,
            {
              y: isDesktop ? 0 : 0,
              width: isDesktop ? PILL_ACTIVE_WIDTH * 2.5 : "100%",
              duration: 0.65,
              ease: "power3.inOut",
              scale: isDesktop ? 0.5 : 1,
              transformOrigin: "left left",
            },
            0
          );

          // Phase 2 — answer card expands
          tl.to(
            card,
            {
              opacity: 1,
              scaleX: 1,
              scaleY: 1,
              maxHeight: isDesktop ? "none" : 999,
              paddingTop: isDesktop ? 18 : 24,
              paddingBottom: isDesktop ? 18 : 24,
              duration: 0.65,
              ease: "power3.out",
              pointerEvents: "auto",
            },
            isDesktop ? 0.35 : 0.1
          );

          // Phase 3 — text content reveals
          tl.to(
            content,
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.55,
              ease: "power3.out",
            },
            isDesktop ? 0.55 : 0.2
          );

          // Phase 4 — pill turns blue (last)
          tl.to(
            pill,
            {
              backgroundColor: PILL_ACTIVE_BG,
              duration: 0.45,
              ease: "power2.out",
            },
            isDesktop ? 0.65 : 0.35
          );

          tlsRef.current[i] = tl;
        });

        return () => {
          tlsRef.current.forEach((t) => t.kill());
          tlsRef.current = [];
        };
      }
    );

    return () => mm.revert();
  }, []);

  const toggleIndex = useCallback(
    (index: number) => {
      const tls = tlsRef.current;
      if (!tls.length) return;

      // If clicking the open one → close it
      if (activeIndex === index) {
        tls[index]?.reverse();
        setActiveIndex(-1);
        return;
      }

      // Close previously open
      if (activeIndex !== -1) tls[activeIndex]?.reverse();

      // Open the new one
      tls[index]?.play();
      setActiveIndex(index);
    },
    [activeIndex]
  );

  return (
    <section className="bg-black text-white py-20 px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
        
          <h2 className="text-4xl sm:text-4xl font-amazingSlab font-bold text-[#0066ee]">
            FAQs
          </h2>
          <p className="mt-4 text-gray-100 max-w-3xl mx-auto font-amazingSlab text-lg">
            Find answers to the most common questions about our services,<br/>
            process, and how we help brands grow.
          </p>
        </div>

        <div className="space-y-6 ">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={index}
                ref={(el) => {
                  rowRefs.current[index] = el;
                }}
                className="relative flex flex-col md:flex-row md:place-items-stretch overflow-hidden h-auto md:h-24 justify-start md:gap-0"
              >
                {/* QUESTION PILL */}
                <button
                  type="button"
                  ref={(el) => {
                    pillRefs.current[index] = el;
                  }}
                  onClick={() => toggleIndex(index)}
                  aria-expanded={isActive}
                  aria-controls={`faq-panel-${index}`}
                  className="shrink-0 rounded-[24px] text-white text-left text-xs  px-4 lg:px-5 lg:py-0 md:px-7 md:py-6 py-4 font-semibold focus:outline-none focus-visible:ring-20 focus-visible:ring-white/60 overflow-hidden border-[1px] z-10 leading-none "



                  style={{ willChange: "width, background-color" }}
                >
                  <span className="block overflow-hidden  text-ellipsis lg:text-[18px] md:text-[15px] font-rockwellNova line-clamp-0 ">
                    {index + 1}. {faq.question}
                  </span>
                </button>

                {/* ANSWER CARD — always mounted, GSAP controls visibility */}
                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`min-w-0 rounded-[24px] bg-[#44444485] text-[#ffffff] mb-0 lg:pl-24 px-6 md:px-10 shadow-[0_20px_60px_rgba(0,0,0,0.25)] md:absolute md:top-0 md:bottom-0 md:right-0 md:w-[calc(100%-320px)] overflow-hidden transition-[max-height,padding] duration-300 ease-out ${isActive ? "max-h-[999px] py-6" : "max-h-0 py-0"} md:max-h-none md:py-2`}
                  style={{ willChange: "transform, opacity, max-height, padding" }}
                >
                  <p
                    ref={(el) => {
                      contentRefs.current[index] = el;
                    }}
                    className="text-xs lg:text-[14px] md:text-[12px] sm:text-[10px] leading-relaxed font-medium text-wrap font-amazingSlab"
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}