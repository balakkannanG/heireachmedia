"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);
const ROW_HEIGHT = 220; // vertical spacing
const LERP = 0.12; // smoothness (lower = more glidy between slides)

export default function BrandsVerticalCascade() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<Array<HTMLDivElement | null>>([]);
  const activeIndex = useRef(0);
  const targetIndex = useRef(0);
  const rafRef = useRef<number | null>(null);
  const runningRef = useRef(false);

  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  const itemsPerRow = isMobile === true ? 2 : 4;
  const total = Math.ceil(brands.length / itemsPerRow);

  // Split brands into rows based on the current viewport size
  const rows = Array.from({ length: total }, (_, i) =>
    brands.slice(i * itemsPerRow, i * itemsPerRow + itemsPerRow)
  );

  useEffect(() => {
    if (isMobile === null) return;

    const section = sectionRef.current;
    const carousel = containerRef.current;
    if (!section || !carousel) return;

    const setTargetIndex = (progress: number) => {
      targetIndex.current = Math.min(
        Math.max(progress * (total - 1), 0),
        total - 1
      );
    };

    const renderRows = () => {
      activeIndex.current +=
        (targetIndex.current - activeIndex.current) * LERP;
      activeIndex.current = Math.min(
        Math.max(activeIndex.current, 0),
        total - 1
      );

      const rowHeight =
        rowsRef.current.find((row) => row !== null)?.offsetHeight || ROW_HEIGHT;
      rowsRef.current.forEach((el, i) => {
        if (!el) return;

        const distance = i - activeIndex.current;
        const absDistance = Math.abs(distance);
        gsap.set(el, {
          y: distance * rowHeight,
          scale: 1 - absDistance * 0.15,
          opacity: 1 - absDistance * 0.25,
          zIndex: 100 - absDistance * 10,
        });
      });
    };

    const update = () => {
      if (!runningRef.current) return;
      renderRows();
      rafRef.current = requestAnimationFrame(update);
    };

    renderRows();

    const startAnimation = () => {
      if (runningRef.current) return;
      runningRef.current = true;
      rafRef.current = requestAnimationFrame(update);
    };

    const stopAnimation = () => {
      runningRef.current = false;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      activeIndex.current = 0;
      targetIndex.current = 0;
      renderRows();
    };

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top -20%",
      end: () => `+=${carousel.offsetHeight || window.innerHeight}`,
      pin: section,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onEnter: startAnimation,
      onEnterBack: startAnimation,
      onLeaveBack: stopAnimation,
      onRefresh: (self) => {
        setTargetIndex(self.progress);
        renderRows();
      },
      onUpdate: (self) => {
        setTargetIndex(self.progress);
      },
    });

    return () => {
      trigger.kill();
      runningRef.current = false;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isMobile, total]);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const updateIsMobile = () => setIsMobile(mobileQuery.matches);
    updateIsMobile();
    mobileQuery.addEventListener("change", updateIsMobile);
    return () => mobileQuery.removeEventListener("change", updateIsMobile);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate bg-[#0a0a0a] text-white py-0 after:absolute after:inset-x-0 after:top-0 after:bottom-[calc(100%_-_120vh)] after:-z-10 after:bg-[#0a0a0a]"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="container mx-auto  pt-12 pb-3"
      >
        <h2 className="text-4xl md:text-6xl xs:text-4xl lg:text-4xl font-amazingSlab font-bold text-primary_text mb-4 text-center max-w-[913px] mx-auto">
          Some of The Brands That Matter
        </h2>
        <p className="text-lg text-gray-300 font-amazingSlab text-center max-w-[913px] mx-auto">
          We&apos;re proud to have partnered with clients across all the
          industries. Delivering impactful results for startups, SMEs, and
          global enterprises.
        </p>
      </motion.div>
      <div
        ref={containerRef}
        className="animationbox relative h-[600px]  overflow-hidden lg:flex items-center  justify-center "
      >
        {rows.map((row, rowIndex) => (

          <div
            key={rowIndex}
            ref={(el) => {
              rowsRef.current[rowIndex] = el;
            }}
            className="absolute xs:inset-x-0 top-1/2  w-full lg:max-w-8xl xl:max-w-7xl px-6 -translate-y-1/2"
          >
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-12 items-center justify-center ">
              {row.map((brand, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center h-44 rounded-xl
                  border border-white/20
                  bg-gradient-to-b from-black/10 to-transparent 
                  backdrop-blur-md "
                >
                  <div className="relative w-48 h-[150px] ">
                    <Image
                      src={brand.icon}
                      alt={brand.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {/* Mobile screen and tab screen  */}
      {/* <div className="lg:hidden flex flex-wrap gap-x-[80px] lg:gap-y-[80px] gap-y-[10px] justify-center">
       {brands.map((brand, index) => (
            <motion.div
              className="flex-[0_0_calc(21%-20px)] xs:flex-[0_0_calc(35%-20px)] flex justify-center items-center lg:hidden"
              onHoverStart={() => setHoveredBrandIndex(index)}
              onHoverEnd={() => setHoveredBrandIndex(null)}
              key={brand.title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5,delay:0.9 } },
              }}
            >
              <div className="relative h-[90px] w-full">
                <Image
                  src={
                    isMobile ? brand.icon : (hoveredBrandIndex === index ? brand.icon : brand.iconshaded)
                  }
                  alt={brand.title}
                  fill
                  style={{ objectFit: "contain" }}
                />
              </div>
            </motion.div>
          ))}
        </div> */}
    </section>
  );
}

/* ---------------- DATA ---------------- */

const brands = [
      {
    title: "anythinkmedia",
    iconshaded: "/images/SVG/anythinkmedia bw.svg",
    icon: "/images/SVG/Anythink Media.svg",
  },
  {
    title: "Arafah Group",
    iconshaded: "/images/SVG/ArafahGroupbw.svg",
    icon: "/images/SVG/Arafah Group.svg",
  },
 
  {
    title: "British Nursery",
    iconshaded: "/images/SVG/British Nursery bw.svg",
    icon: "/images/SVG/British Nursery.svg",
  },

  {
    title: "CFX",
    iconshaded: "/images/SVG/CFX bw.svg",
    icon: "/images/SVG/CFX.svg",
  },
       {
    title: "Cleveland",
    iconshaded: "/images/SVG/Cleveland bw.svg",
    icon: "/images/SVG/Cleveland.svg",
  },
  {
    title: "Cosmos",
    iconshaded: "/images/SVG/Cosmos bw.svg",
    icon: "/images/SVG/Cosmos.svg",
  },
  {
    title: "dad interio",
    iconshaded: "/images/SVG/Cosmos bw.svg",
    icon: "/images/SVG/dad interio svg.svg",
  },
  {
    title: "Fareen Azeez",
    iconshaded: "/images/SVG/Fareen Azeez bw.svg",
    icon: "/images/SVG/Fareen Azeez.svg",
  },
  {
    title: "Fusion mont",
    iconshaded: "/images/SVG/Fusion mont bw.svg",
    icon: "/images/SVG/Fusion mont.svg",
  },
  {
    title: "GMS Logo With White Boarder",
    iconshaded: "/images/SVG/Fusion mont bw.svg",
    icon: "/images/SVG/GMS Logo With White Boarder.svg",
  },
  {
    title: "Jhanavi Traders",
    iconshaded: "/images/SVG/Jhanavi Traders bw.svg",
    icon: "/images/SVG/Jhanavi Traders.svg",
  },
      {
    title: "Jobshop",
    iconshaded: "/images/SVG/Jobshop bw.svg",
    icon: "/images/SVG/JobShop.svg",
  },
  {
    title: "Justice Partner",
    iconshaded: "/images/SVG/Justice Partner bw.svg",
    icon: "/images/SVG/Justice Partner.svg",
  },
  {
    title: "Lakme ademy",
    iconshaded: "/images/SVG/Lakme ademy.svg",
    icon: "/images/SVG/Lakme ademy.svg",
  },
  {
    title: "Lakme salon",
    iconshaded: "/images/SVG/Lakme salon bw.svg",
    icon: "/images/SVG/Lakme salon.svg",
  },
  {
    title: "One world school",
    iconshaded: "/images/SVG/One world school bw.svg",
    icon: "/images/SVG/One world school.svg",
  },
 
  {
    title: "Rama Ayur Vaidya",
    iconshaded: "/images/SVG/Sammprada bw.svg",
    icon: "/images/SVG/Rama Ayur Vaidya.svg",
  },
  {
    title: "Sammprada",
    iconshaded: "/images/SVG/Sammprada bw.svg",
    icon: "/images/SVG/Sammprada.svg",
  },
  {
    title: "Samriddhi",
    iconshaded: "/images/SVG/Samriddhi bw.svg",
    icon: "/images/SVG/Samriddhi.svg",
  },
   {
    title: "Shobha",
    iconshaded: "/images/SVG/Shobha bw.svg",
    icon: "/images/SVG/Shobha.svg",
  },
    {
    title: "Silicon city",
    iconshaded: "/images/SVG/Silicon city bw.svg",
    icon: "/images/SVG/Silicon city.svg",
  },
      {
    title: "Sambrama Media House",
    iconshaded: "/images/SVG/Sambrama Media House bw.svg",
    icon: "/images/SVG/Sambrama Media.svg",
  },  

  {
    title: "Sree vinayaka Graphics",
    iconshaded: "/images/SVG/Sree vinayaka Graphics bw.svg",
    icon: "/images/SVG/Sree vinayaka Graphics.svg",
  },
  {
    title: "Studione",
    iconshaded: "/images/SVG/Studione bw.svg",
    icon: "/images/SVG/Studione.svg",
  },
   {
    title: "Quantum Algo",
    iconshaded: "/images/SVG/Quantum Algo bw.svg",
    icon: "/images/SVG/Quantum Algo.svg",
  },
  {
    title: "The Zen Aura",
    iconshaded: "/images/SVG/The Zen Aura bw.svg",
    icon: "/images/SVG/The Zen Aura.svg",
  },
  {
    title: "Viva vertex",
    iconshaded: "/images/SVG/Viva vertex bw.svg",
    icon: "/images/SVG/Viva vertex.svg",
  },
  {
    title: "wedtech svg",
    iconshaded: "/images/SVG/Wedtech svg bw.svg",
    icon: "/images/SVG/Wedtech svg.svg",
  },
  
];
