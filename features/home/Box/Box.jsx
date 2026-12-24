"use client";

import React, { useEffect, useId, useRef } from "react";
import "./Box.css";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import MotionPathPlugin from "gsap/MotionPathPlugin";
import Header from "@/lib/ui/heading";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const AnimatedDashPath = ({ id, d, strokeWidth }) => (
  <>
    <defs>
      <mask
        id={id}
        maskUnits="userSpaceOnUse"
        maskContentUnits="userSpaceOnUse"
        x="-1200"
        y="-1200"
        width="3000"
        height="3000"
      >
        <path
          className="motionPathReveal"
          d={d}
          fill="none"
          stroke="white"
          strokeWidth={strokeWidth}
        />
      </mask>
    </defs>
    <path
      className="motionPath"
      d={d}
      fill="none"
      stroke="white"
      strokeWidth={strokeWidth}
      strokeDasharray="8 8"
      strokeLinecap="round"
      mask={`url(#${id})`}
    />
  </>
);

const viewBoxes = {
  row1Col1: "-180 -10 700 140",
  row1Col2: "-180 -10 700 140",
  row3Col1: "58 20 210 160",
  row3Col2: "-55 0 520 180",
  row3Col3: "-10 0 50 100",
};

const pathData = {
  row1Col1: "M2.5 115V2.5H350V80",
  row1Col2: "M2.5 115V2.5H350V80",
  row3Col1: "M0 150H170V35",
  row3Col2: "M2.20 13.608V160H420.80V30.200",
  row3Col3: "M21 2V30",
};

const scaleData = {
  row1Col1: 1,
  row1Col2: 1,
  row3Col1: 0.9,
  row3Col2: 1,
  row3Col3: 1,
};

const strokeWidth = {
  row1Col1: 3,
  row1Col2: 3,
  row3Col1: 3,
  row3Col2: 3,
  row3Col3: 3,
};

const Box = () => {
  const boxRef = useRef(null);
  const pathMaskId = useId().replace(/:/g, "");

  useEffect(() => {
    if (!boxRef.current) return;

    let isActive = true;
    let refreshFrame = null;
    const media = gsap.matchMedia();

    media.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        const q = gsap.utils.selector(boxRef);
        const pinElement = boxRef.current.closest("#our-approach-side");

        const paths = q(".motionPath");
        const revealPaths = q(".motionPathReveal");
        const triangles = q(".triangle");
        const cards = q(".quarter-width section");
        const logo = q(".approach-logo");

        if (
          !pinElement ||
          paths.length < 5 ||
          revealPaths.length < 5 ||
          triangles.length < 5 ||
          cards.length < 4 ||
          logo.length < 1
        ) {
          return;
        }

        revealPaths.forEach((path) => {
          const length = path.getTotalLength();

          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        });

        gsap.set(triangles, { opacity: 0 });

        const masterTl = gsap.timeline({
          scrollTrigger: {
            trigger: pinElement,
            start: "top 20%",
            end: () => `+=${window.innerHeight * 2}`,
            scrub: true,
            pin: pinElement,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          },
        });

        masterTl.to(triangles[2], { opacity: 1, duration: 0 }, 0.5);

        masterTl.to(
          triangles[2],
          {
            duration: 30,
            ease: "none",
            motionPath: {
              path: paths[2],
              align: paths[2],
              autoRotate: 90,
              alignOrigin: [0.5, 0.5],
            },
          },
          0.5,
        );

        masterTl.to(triangles[0], { opacity: 1, duration: 0 }, 45);

        masterTl.to(
          triangles[0],
          {
            duration: 50,
            ease: "none",
            motionPath: {
              path: paths[0],
              align: paths[0],
              autoRotate: 270,
              alignOrigin: [0.5, 0.5],
            },
          },
          45,
        );

        masterTl.to(triangles[3], { opacity: 1, duration: 0 }, 110);

        masterTl.to(
          triangles[3],
          {
            duration: 50,
            ease: "none",
            motionPath: {
              path: paths[3],
              align: paths[3],
              autoRotate: 90,
              alignOrigin: [0.5, 0.5],
            },
          },
          110,
        );

        masterTl.to(triangles[1], { opacity: 1, duration: 0 }, 170);

        masterTl.to(
          triangles[1],
          {
            duration: 50,
            ease: "none",
            motionPath: {
              path: paths[1],
              align: paths[1],
              autoRotate: 270,
              alignOrigin: [0.5, 0.5],
            },
          },
          170,
        );

        masterTl.to(triangles[4], { opacity: 1, duration: 0 }, 230);

        masterTl.to(
          triangles[4],
          {
            duration: 20,
            ease: "none",
            motionPath: {
              path: paths[4],
              align: paths[4],
              autoRotate: 270,
              alignOrigin: [0.5, 0.5],
            },
          },
          230,
        );

        masterTl.to(
          revealPaths[2],
          { duration: 30, strokeDashoffset: 0, ease: "none" },
          0.5,
        );
        masterTl.to(
          revealPaths[0],
          { duration: 50, strokeDashoffset: 0, ease: "none" },
          45,
        );
        masterTl.to(
          revealPaths[3],
          { duration: 50, strokeDashoffset: 0, ease: "none" },
          110,
        );
        masterTl.to(
          revealPaths[1],
          { duration: 50, strokeDashoffset: 0, ease: "none" },
          170,
        );
        masterTl.to(
          revealPaths[4],
          { duration: 20, strokeDashoffset: 0, ease: "none" },
          230,
        );

        const cardRevealSequences = [
          { card: cards[0], order: ["p", "h4", "img"], start: 32 },
          { card: cards[1], order: ["h4", "p", "img"], start: 97 },
          { card: cards[2], order: ["p", "h4", "img"], start: 160 },
          { card: cards[3], order: ["h4", "p", "img"], start: 222 },
        ];

        cardRevealSequences.forEach(({ card, order, start }) => {
          order.forEach((selector, index) => {
            const element = card.querySelector(selector);

            if (element) {
              masterTl.fromTo(
                element,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 2, ease: "power2.out" },
                start + index * 2,
              );
            }
          });
        });

        masterTl.fromTo(
          logo[0],
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 5, ease: "power2.out" },
          260,
        );
      }, boxRef);

      refreshFrame = requestAnimationFrame(() => {
        if (isActive) ScrollTrigger.refresh();
      });

      return () => ctx.revert();
    });

    document.fonts.ready.then(() => {
      if (isActive) ScrollTrigger.refresh();
    });

    return () => {
      isActive = false;
      if (refreshFrame !== null) cancelAnimationFrame(refreshFrame);
      media.revert();
    };
  }, []);

  return (
    <div ref={boxRef} className="w-full">
      <div className="smooth-wrapper hidden w-full lg:block">
        <div className="smooth-content w-full">
          <div className="boxani flex w-full justify-center items-center relative">
            <div className="relative w-full overflow-hidden">
              <Header
                name="Our Approach"
                type="h2"
                className="text-center text-4xl"
              />

              <div className="flex w-full justify-center items-center relative">
                <div className="grid-layout relative">
                  <div className="half-width flex justify-center items-center relative top-6 ">
                    <svg
                      width="100%"
                      height="100%"
                      viewBox={viewBoxes.row1Col1}
                      fill="none"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <path
                        className="triangle"
                        d="M306.49 118.752L287.871 91.0018L325.11 91.0018L306.49 118.752Z"
                        transform={`scale(${scaleData.row1Col1})`}
                        fill="white"
                      />
                      <AnimatedDashPath
                        id={`${pathMaskId}-row1-col1`}
                        d={pathData.row1Col1}
                        strokeWidth={strokeWidth.row1Col1}
                      />
                    </svg>
                  </div>

                  <div className="half-width flex justify-center items-center relative top-6">
                    <svg
                      width="100%"
                      height="100%"
                      viewBox={viewBoxes.row1Col2}
                      fill="none"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <path
                        className="triangle"
                        d="M306.49 118.752L287.871 91.0018L325.11 91.0018L306.49 118.752Z"
                        transform={`scale(${scaleData.row1Col2})`}
                        fill="white"
                      />
                      <AnimatedDashPath
                        id={`${pathMaskId}-row1-col2`}
                        d={pathData.row1Col2}
                        strokeWidth={strokeWidth.row1Col2}
                      />
                    </svg>
                  </div>

                  <div className="quarter-width flex items-center justify-center relative">
                    <section className="flex flex-col items-center">
                      <img
                        src="/images/Asstes/Discovery.svg"
                        alt="Discovery"
                        className="h-[140px] animationgsap shadow-[0_0px_60px_rgba(0,102,187,0.50)]"
                      />
                      <h4 className="text-white text-center text-[1.5rem] font-bold animationgsap">
                        Discovery
                      </h4>
                      <p className="text-white text-center text-[0.8rem] animationgsap opacity-0">
                        We dive deep into understanding your brand essence,
                        mission & vision.
                      </p>
                    </section>
                  </div>

                  <div className="quarter-width flex items-center justify-center relative">
                    <section className="flex flex-col items-center">
                      <h4 className="text-white text-center text-[1.5rem] font-bold animationgsap">
                        Strategy
                      </h4>
                      <p className="text-white text-center text-[0.8rem] animationgsap opacity-0 mb-2">
                        We craft bespoke strategies that position your brand as
                        a market leader.
                      </p>
                      <img
                        src="/images/Asstes/Strategy.svg"
                        alt="Strategy"
                        className="h-[140px] animationgsap shadow-[0_0px_60px_rgba(0,102,187,0.50)]"
                      />
                    </section>
                  </div>

                  <div className="quarter-width flex items-center justify-center relative">
                    <section className="flex flex-col items-center">
                      <img
                        src="/images/Asstes/Execution.svg"
                        alt="Execution"
                        className=" h-[140px] animationgsap shadow-[0_0px_60px_rgba(0,102,187,0.50)]"
                      />
                      <h4 className="text-white text-center text-[1.5rem] font-bold animationgsap">
                        Execution
                      </h4>
                      <p className="text-white text-center text-[0.8rem] animationgsap opacity-0">
                        We bring ideas to life with stunning visuals, compelling
                        content & data-backed campaigns.
                      </p>
                    </section>
                  </div>

                  <div className="quarter-width flex items-center justify-center relative">
                    <section className="flex flex-col items-center">
                      <h4 className="text-white text-center text-[1.5rem] font-bold animationgsap">
                        Optimization
                      </h4>
                      <p className="text-white text-center text-[0.8rem] animationgsap opacity-0 mb-2">
                        We analyze, refine & elevate performance to ensure
                        long-term success.
                      </p>
                      <img
                        src="/images/Asstes/Optimization.svg"
                        alt="Optimization"
                        className=" h-[140px] animationgsap shadow-[0_0px_60px_rgba(0,102,187,0.50)]"
                      />
                    </section>
                  </div>

                  <div className="one-col flex justify-center items-center relative">
                    <svg
                      width="100%"
                      height="100%"
                      viewBox={viewBoxes.row3Col1}
                      fill="none"
                      className="mt-5"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <path
                        className="triangle"
                        d="M22.875 0L45.75 38.0882H0L22.875 0Z"
                        transform={`scale(${scaleData.row3Col1})`}
                        fill="white"
                      />
                      <AnimatedDashPath
                        id={`${pathMaskId}-row3-col1`}
                        d={pathData.row3Col1}
                        strokeWidth={strokeWidth.row3Col1}
                      />
                    </svg>
                  </div>

                  <div className="two-col flex justify-center items-center relative">
                    <svg
                      width="100%"
                      height="100%"
                      viewBox={viewBoxes.row3Col2}
                      fill="none"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <path
                        className="triangle"
                        d="M22.875 0L45.75 38.0882H0L22.875 0Z"
                        transform={`scale(${scaleData.row3Col2})`}
                        fill="white"
                      />
                      <AnimatedDashPath
                        id={`${pathMaskId}-row3-col2`}
                        d={pathData.row3Col2}
                        strokeWidth={strokeWidth.row3Col2}
                      />
                    </svg>
                  </div>

                  <div className="one-col flex flex-col justify-center items-center relative">
                    <div className="h-full w-full flex justify-center items-center relative">
                      <svg
                        width="100%"
                        height="100%"
                        viewBox={viewBoxes.row3Col3}
                        fill="none"
                        preserveAspectRatio="xMidYMid meet"
                      >
                        <path
                          className="triangle"
                          d="M22 87L10 69H34L22 87Z"
                          transform={`scale(${scaleData.row3Col3})`}
                          fill="white"
                        />
                        <AnimatedDashPath
                          id={`${pathMaskId}-row3-col3`}
                          d={pathData.row3Col3}
                          strokeWidth={strokeWidth.row3Col3}
                        />
                      </svg>
                    </div>

                    <div className="h-full w-full flex justify-center items-center absolute top-5 left-0">
                      <svg
                        width="103"
                        height="103"
                        viewBox="-4 -30 40 100"
                        fill="none"
                        preserveAspectRatio="xMidYMid meet"
                      
                        className="animationgsap approach-logo fill-[#0066ee]  "
                      >
                      <defs>
  <filter id="blueShadow" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="8" result="blur" />
    <feOffset in="blur" dx="0" dy="10" result="offsetBlur" />
    <feFlood floodColor="#0066bb" floodOpacity="0.5" result="color" />
    <feComposite in="color" in2="offsetBlur" operator="in" result="shadow" />
    <feMerge>
      <feMergeNode in="shadow" />
      <feMergeNode in="SourceGraphic" />
    </feMerge>
  </filter>
</defs>
                        <g  clipPath="url(#clip0_1665_13709)" >
                          <path
                            d="M0.187442 52.0004H0V36.8345H0.187442C4.24767 36.8345 7.54907 33.3893 7.54907 29.1522V23.833H0V3.74219H19.2521V32.1053C19.2521 43.075 10.6993 52.0004 0.187442 52.0004ZM0.377907 37.2258V51.6061C10.5935 51.4988 18.8742 42.7943 18.8742 32.1084V4.13656H0.377907V23.4386H7.92698V29.1522C7.92698 33.5408 4.55605 37.1216 0.377907 37.2258Z"
                            fill="white"
                       
                          />
                          <path
                            d="M48.4142 52.0004H29.1621V23.6374C29.1621 12.6676 37.7149 3.74219 48.2268 3.74219H48.4142V18.9081H48.2268C44.1665 18.9081 40.8651 22.3533 40.8651 26.5904V31.9097H48.4142V52.0004ZM29.54 51.6061H48.0363V32.304H40.4872V26.5904C40.4872 22.2018 43.8582 18.621 48.0363 18.5169V4.13656C37.8207 4.24383 29.54 12.9484 29.54 23.6342V51.6029V51.6061Z"
                            fill="white"
                            
                          />
                          <path
                            d="M33.126 47.8639V19.6964C33.126 8.81811 41.576 0 52.0002 0V14.7715C47.8311 14.7715 44.4511 18.2988 44.4511 22.6494V28.1643H52.0002V47.8607H33.126V47.8639Z"
                            fill="#0066bb"
                            filter="url(#blueShadow)" 
                          />
                          <path
                            d="M22.8371 0V28.1675C22.8371 39.0457 14.3871 47.8639 3.96289 47.8639V33.0923C8.13196 33.0923 11.512 29.5651 11.512 25.2144V19.6996H3.96289V0H22.8371Z"
                            fill="#0066bb"
                            filter="url(#blueShadow)"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_1665_13709">
                            <rect width="102.5" height="102.5" fill="white" />
                          </clipPath>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Box;
