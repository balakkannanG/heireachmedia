  {/* Carousel Gallery */}
      <motion.div
        ref={cardsRef}
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut",delay: 0.2 }}
        className="relative w-full flex flex-col items-center justify-center overflow-hidden py-20  "
        style={{ perspective: "1200px" }}
      >
       

        {/* Current Slide - Large, Center */}
        <motion.div
          key={`current-${currentSlide}`}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative w-full max-w-6xl z-10"
        >
          
          <div className=" grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-5 md:gap-6 px-4 py-12 ">
            {slides[currentSlide].map((brand, idx) => (
              <motion.div
                key={`current-${idx}`}
                initial={{ opacity: 0, y: 50, scale: 1 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex items-center justify-center rounded-lg border border-primary_text/30 bg-gradient-to-b from-primary_text/10 to-transparent backdrop-blur-sm hover:border-primary_text/50 hover:from-primary_text/20 transition-all duration-300 h-24 xs:h-32 sm:h-40 md:h-26 lg:h-40"
              >
                <div className="relative w-16 h-16 xs:w-20 xs:h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 lg:w-44 lg:h-44 ">
                  <Image
                    src={brand.icon}
                    alt={brand.title}
                    fill
                    style={{ objectFit: "contain" }}
                    className="drop-shadow-lg"
                    priority
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Next Slide - Small, Below */}
        <motion.div
          key={`next-${nextSlideIndex}`}
          initial={{ scale: 0.9, opacity: 0.5,  }}
          animate={{ scale: 0.7, opacity: 0.6 }}
          transition={{ duration: 0.6, ease: "easeInOut", }}
          className="absolute w-full max-w-5xl"
          style={{ bottom: 80 }}
        >
          <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-2 xs:gap-3 sm:gap-4 px-4">
            {slides[nextSlideIndex].map((brand, idx) => (
              <motion.div
                key={`next-${idx}`}
                initial={{ opacity: 1, y: 80, scale: 1 }}
                animate={{ opacity: 1, y: 80, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay : idx * 0.1}}
                className="flex items-center justify-center rounded-lg border border-primary_text/10 bg-gradient-to-b from-primary_text/3 to-transparent h-16 xs:h-20 sm:h-24 md:h-28"
              >
                <div className="relative w-10 h-10 xs:w-12 xs:h-12 sm:w-16 sm:h-16 md:w-20 md:h-20">
                  <Image
                    src={brand.icon}
                    alt={brand.title}
                    fill
                    style={{ objectFit: "contain" }}
                    className="drop-shadow-lg"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
         {/* Previous Slide - Small, Above */}
        <motion.div
          key={`prev-${prevSlideIndex}`}
          initial={{ scale: 0.9, opacity: 0.6 }}
          animate={{ scale: 0.7, opacity: 0.5 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="absolute w-full max-w-5xl "
        >
          <div className=" grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-2 xs:gap-3 sm:gap-4 px-4 ">
            {slides[prevSlideIndex].map((brand, idx) => (
              console.log(idx),
              
              <motion.div
                key={`prev-${idx}`}
                initial={{ opacity: 1, y: -150, scale: 1 }}
                animate={{ opacity: 1, y: -150, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", }}
                className="flex items-center justify-center rounded-lg border border-primary_text/10 bg-gradient-to-b from-primary_text/3 to-transparent h-16 xs:h-20 sm:h-24 md:h-28"
              >
                <div className="relative w-10 h-10 xs:w-12 xs:h-12 sm:w-16 sm:h-16 md:w-20 md:h-20">
                  <Image
                    src={brand.icon}
                    alt={brand.title}
                    fill
                    style={{ objectFit: "contain" }}
                    className="drop-shadow-lg"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Navigation Buttons */}
        <div className="actions absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-6 z-50 lg:hidden">
          <button
            ref={prevBtnRef}
            className="prev px-6 py-3 bg-gradient-to-b from-[#575757] to-[#414141] text-white font-semibold rounded-md hover:from-primary_text hover:to-primary_text hover:text-[#ffffff] transition-all duration-300 text-sm uppercase"
          >
            Prev
          </button>
          <button
            ref={nextBtnRef}
            className="next px-6 py-3 bg-gradient-to-b from-[#575757] to-[#414141] text-white font-semibold rounded-md hover:from-primary_text hover:to-primary_text hover:text-[#ffffff] transition-all duration-300 text-sm uppercase"
          >
            Next
          </button>
        </div>

      </motion.div>


// return code
 const [currentSlide, setCurrentSlide] = useState(0);
  const cardsRef = useRef<HTMLDivElement>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  const brandsPerSlide = 4;
  const totalSlides = Math.ceil(brands.length / brandsPerSlide);
  
  // Create slides from brands
  const slides = Array.from({ length: totalSlides }, (_, slideIndex) => {
    const startIndex = slideIndex * brandsPerSlide;
    return brands.slice(startIndex, startIndex + brandsPerSlide);
  });

  useEffect(() => {
    const handleNext = () => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    };

    const handlePrev = () => {
      setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    };

    const handleWheel = (e: WheelEvent) => {
      if (cardsRef.current?.contains(e.target as Node)) {
        // Allow scrolling to next section when on last slide scrolling down
        if (currentSlide === totalSlides - 1 && e.deltaY > 0) {
          return; // Don't prevent default, allow normal scroll
        }
        // Allow scrolling to previous section when on first slide scrolling up
        if (currentSlide === 0 && e.deltaY < 0) {
          return; // Don't prevent default, allow normal scroll
        }
        
        e.preventDefault();
        if (e.deltaY > 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    };

    prevBtnRef.current?.addEventListener("click", handlePrev);
    nextBtnRef.current?.addEventListener("click", handleNext);
    document.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      prevBtnRef.current?.removeEventListener("click", handlePrev);
      nextBtnRef.current?.removeEventListener("click", handleNext);
      document.removeEventListener("wheel", handleWheel);
    };
  }, [totalSlides, currentSlide]);

  // Get slide indices for 3-slide view (previous, current, next)
  const getPrevSlide = (index: number) => (index - 1 + totalSlides) % totalSlides;
  const getNextSlide = (index: number) => (index + 1) % totalSlides;

  const prevSlideIndex = getPrevSlide(currentSlide);
  const nextSlideIndex = getNextSlide(currentSlide);




  <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="container mx-auto px-4 pt-12 pb-8"
        >
          <h2 className="text-3xl md:text-4xl lg:text-4xl font-amazingSlab font-bold text-primary_text mb-4 text-center max-w-[913px] mx-auto">
            Some of The Brands That Matter
          </h2>
          <p className="text-lg text-gray-300 font-amazingSlab text-center max-w-[913px] mx-auto">
            We&apos;re proud to have partnered with clients across all the
            industries. Delivering impactful results for startups, SMEs, and
            global enterprises.
          </p>
        </motion.div>
  


// ! our apporoch

"use client";
 
 import CustomSection from "@/lib/ui/customSection";
 // import style from "./index.module.css";
 import Image from "next/image";
 import { useEffect, useState } from "react";
 import Box from "./Box/Box";
 import { gsap } from "gsap";
 import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
 
 const InfoCard = ({ src, heading, content }: any) => {
   return (
     <div id="our-approach">
       <div
         className="relative w-full h-48 mt-6 overflow-hidden rounded-2xl bg-white"
         style={{
           border: "2px solid var(--primary-color)",
         }}
       >
         <Image
           src={src}
           alt="Side Graphic Bottom Right"
           layout="fill"
           objectFit="cover"
           
         />
       </div>
       <div>
         <div className="flex justify-center font-amazingSlab text-2xl font-bold my-2">
           {heading}
         </div>
         <div className="whitespace-pre-wrap text-center max-w-72 font-amazingSlab text-base font-normal ">
           {content}
         </div>
       </div>
     </div>
   );
 };
 
 const infoCards = [
   {
     src: "/images/approach/Discovery.svg",
     heading: "Discovery",
     content:
       "We dive deep into understanding your hello brand essence, mission & vision.",
   },
   {
     src: "/images/approach/Strategy.svg",
     heading: "Strategy",
     content:
       "We craft bespoke strategies that position your brand as a market leader.",
   },
   {
     src: "/images/approach/Execution.svg",
     heading: "Execution",
     content:
       "We bring ideas to life with stunning visuals, compelling content & data-backed campaigns.",
   },
   {
     src: "/images/approach/Optimization.svg",
     heading: "Optimization",
     content:
       "We analyze, refine & elevate performance to ensure long-term success.",
   },
 ];
 
 export default function OurApproach() {
   const [isVisible, setIsVisible] = useState(false);
 
   useEffect(() => {
     gsap.registerPlugin(ScrollTrigger);
 
     const mainBox = document.querySelector('.mainbox');
     if (!mainBox) return;
 
     // Set initial styles for smooth animation with GPU acceleration
     gsap.set('.mainbox', {
       scale: 0.88,
       borderRadius: '0px',
       opacity: 0.5,
       willChange: 'transform, opacity',
       force3D: true,
     });
 
     gsap.set('.mainbox-content', {
       y: 40,
       opacity: 0,
       willChange: 'transform, opacity',
       force3D: true,
     });
 
     // Custom smooth easing function using exponential interpolation
     let currentProgress = 0;
     let targetProgress = 0;
 
     // Create sticky scroll trigger animation with ultra-smooth settings
     const lineTl = gsap.timeline({
       scrollTrigger: {
         trigger: '.mainbox',
         start: 'top 14%',
         end: '+=20000',
         scrub: true,
         pin: true,
         pinSpacing: true,
         markers: false,
         anticipatePin: 1,
         invalidateOnRefresh: true,
         fastScrollEnd: true,
         preventOverlaps: true,
         onUpdate: (self) => {
           targetProgress = self.progress;
           
           // Update visibility based on ScrollTrigger progress
           const section = document.getElementById("our-approach");
           if (section) {
             const rect = section.getBoundingClientRect();
             const isVisible = rect.top < window.innerHeight - 100 && rect.bottom > 100;
             setIsVisible(isVisible);
           }
         }
       },
     });
 
     // Smooth interpolation using requestAnimationFrame
     const smoothUpdate = () => {
       // Lerp for ultra-smooth transition (lower value = slower, smoother)
       currentProgress += (targetProgress - currentProgress) * 0.04;
       
       // Apply smooth progress to timeline
       lineTl.progress(currentProgress);
       
       requestAnimationFrame(smoothUpdate);
     };
     smoothUpdate();
 
     // Animate the main box during scroll with ultra-smooth easing
     lineTl.to('.mainbox', {
       scale: 1,
       borderRadius: '20px',
       opacity: 1,
       ease: 'none',
       duration: 10,
       force3D: true,
     }, 0);
 
     // Animate content inside with smooth stagger
     lineTl.to('.mainbox-content', {
       y: 0,
       opacity: 1,
       ease: 'none',
       duration: 10,
       force3D: true,
     }, 2);
 
     return () => {
       // Kill only this specific timeline and its ScrollTrigger
       if (lineTl.scrollTrigger) {
         lineTl.scrollTrigger.kill(true);
       }
       lineTl.kill();
     };
   }, []);
   return (
     <CustomSection sectionId="our-approach-side" className="mainbox">
       
       <Box/>
    
           <div
           id="our-approach"
           className="flex flex-wrap gap-8 justify-center px-10 py-4 space-4 lg:hidden"
           >
           {infoCards.map((card, index) => (
             <InfoCard
               key={index}
               src={card.src}
               heading={card.heading}
               content={card.content}
             />
           ))}
         </div>
     </CustomSection>
   );
 }

//  oringal code

"use client";

import CustomSection from "@/lib/ui/customSection";
// import style from "./index.module.css";
import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Header from "@/lib/ui/heading";

const InfoCard = ({ src, heading, content }: any) => {
  return (
    <div id="our-approach">
      <div
        className="relative w-full h-48 mt-6 overflow-hidden rounded-2xl bg-white"
        style={{
          border: "2px solid var(--primary-color)",
        }}
      >
        <Image
          src={src}
          alt="Side Graphic Bottom Right"
          layout="fill"
          objectFit="cover"
        />
      </div>
      <div>
        <div className="flex justify-center font-amazingSlab text-2xl font-bold my-2">
          {heading}
        </div>
        <div className="whitespace-pre-wrap text-center max-w-72 font-amazingSlab text-base font-normal ">
          {content}
        </div>
      </div>
    </div>
  );
};

const infoCards = [
  {
    src: "/images/approach/Discovery.svg",
    heading: "Discovery",
    content:
      "We dive deep into understanding your hello brand essence, mission & vision.",
  },
  {
    src: "/images/approach/Strategy.svg",
    heading: "Strategy",
    content:
      "We craft bespoke strategies that position your brand as a market leader.",
  },
  {
    src: "/images/approach/Execution.svg",
    heading: "Execution",
    content:
      "We bring ideas to life with stunning visuals, compelling content & data-backed campaigns.",
  },
  {
    src: "/images/approach/Optimization.svg",
    heading: "Optimization",
    content:
      "We analyze, refine & elevate performance to ensure long-term success.",
  },
];

export default function OurApproach() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("our-approach");
      if (section) {
        const rect = section.getBoundingClientRect();
        const isVisible =
          rect.top < window.innerHeight - 100 && rect.bottom > 100;
        setIsVisible(isVisible);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <CustomSection sectionId="our-approach-side">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2, ease: "anticipate" }}
      >
        <div id="our-approach" className="flex w-full mb-20 ">
          <div
            className="text-center 
          font-amazingSlab
          whitespace-pre-wrap w-full text-lg capitalize font-bold text-[#0066FF] h-[29px]  size-14"
          >
            <Header name="Our approach" type="h2" className="text-center text-3xl" />
            {/* Our approach */}
          </div>
       
        </div>
        <div className="relative mb-24 my-4 h-[500px] w-full lg:block hidden">
          <Image
            src={"/images/OurApproachsvg.svg"}
            alt="Our approach"
            layout="fill"
            objectFit="contain"
          />
          {/* <div className="h-28 w-28 right-[136px] -bottom-28 absolute">
            <Image
              src="/Layer.svg"
              alt="layer"
              layout="fill"
              objectFit="contain"
            />
          </div> */}
        </div>

        <div
          id="our-approach"
          className="flex flex-wrap gap-8 justify-center px-10 py-4 space-4 lg:hidden"
        >
          {infoCards.map((card, index) => (
            <InfoCard
              key={index}
              src={card.src}
              heading={card.heading}
              content={card.content}
            />
          ))}
        </div>
      </motion.div>
    </CustomSection>
  );
}
