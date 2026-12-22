"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import useWindowSize from "@/lib/function/useWindowSize";
import Link from "next/link";
import { useGsapButtonAnimation } from "@/lib/hooks/useGsapButtonAnimation";

export default function Whatsapppage() {
  const [isVisible, setIsVisible] = useState(false);
  const { width } = useWindowSize();
  const button1Ref = useGsapButtonAnimation();
  const button2Ref = useGsapButtonAnimation();

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("whatsapp-section");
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
  const initial = (x: number) => ({ x: x, opacity: 0, width: 0, y: x });
  return (
    <section
      id="whatsapp-section"
      className="relative bg-[#0a0a0a] text-white py-16 px-4 md:px-8 overflow-hidden "
    >
      <motion.div
        className="absolute top-[102px] -left-4 w-[400px] h-[400px]   "
        initial={initial(-100)}
        animate={
          isVisible
            ? { x: 20, opacity: 1, width: width > 800 ? 250 : 100 }
            : initial(-100)
        }
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <Image
          className="h-auto"
          src="/images/AboutUsTopLeft.svg"
          alt="Side Graphic Top Left"
          layout="fill"
        />
      </motion.div>

      <motion.div
        className="absolute bottom-[5rem] -right-5  w-[400px] h-[400px]  "
        initial={initial(100)}
        animate={
          isVisible
            ? {
              x: -20,
              y: 100,
              opacity: 1,
              transition: {
                duration: 0.4,
                ease: "easeInOut",
              },
              width: width > 800 ? 250 : 100,
            }
            : initial(100)
        }
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <Image

          src="/images/aboutCompany/rectangle2.svg"
          alt="Side Graphic Bottom Right"
          layout="fill"
        />
      </motion.div>

      <div className="container mx-auto max-w-[1200px] relative z-10">
        {/* Badge */}
        {/* <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="inline-block bg-[linear-gradient(350deg,#0066ff,white)] px-6 py-3 rounded-full">
            <p className="text-center text-sm md:text-base font-semibold text-gray-900">
              🏆 — &quot;CTX Growth Champion Year 2025&quot; awarded by WhatsApp
            </p>
          </div>
        </motion.div> */}

        {/* Main Heading */}
        <motion.h2
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-center text-primary_text font-amazingSlab mb-4 "
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
        >
          <span className="font-rockwellNova">5</span>X Your Revenue
        </motion.h2>

        {/* Subheading */}
        <motion.h3
          className="text-3xl md:text-5xl lg:text-5xl font-bold text-center text-white mb-6 font-amazingSlab  "
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.35, delay: 0.1, ease: "easeOut" }}
        >
          with the Power of WhatsApp Marketing
        </motion.h3>

        {/* Description */}
        <motion.p
          className="text-center text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-amazingSlab "
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.35, delay: 0.15, ease: "easeOut" }}
        >
          Broadcast, Engage & Convert with an AI-powered WhatsApp Marketing Platform.<br />
          Power your business growth with smart WhatsApp broadcasting, automated messaging, and real-time customer conversations — all from one platform.

        </motion.p>

        {/* Button Container */}
        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-6 items-center "
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.35, delay: 0.2, ease: "easeOut" }}
        >
          {/* Start Trial Button - GSAP Animated */}
          <div ref={button1Ref} className="relative inline-block">
            {/* Animated Border Layer */}
            <div
              className="animated-border-layer absolute inset-0 border-2 border-[#0066ff] rounded-lg pointer-events-none"
            />

            {/* Main Button */}
            <Link
              href="/services/whatsapp-marketing"
              className="main-button-link relative z-10 font-amazingSlab  items-center gap-2 bg-transparent hover:bg-[#0052cc] text-white border-2 border-[#0066ff] font-bold py-4 px-8 rounded-lg transition-colors duration-300 text-lg block"
            >
              Get Started Today
              {/* <span className="text-xl">→</span> */}
            </Link>
          </div>

          {/* Contact Team Button - GSAP Animated */}
          <div ref={button2Ref} className="relative inline-block">
            {/* Animated Border Layer */}
            <div
              className="animated-border-layer absolute inset-0 border-2 border-white rounded-lg pointer-events-none"
            />

            {/* Main Button */}
            <Link
              href="/lets-connect"
              className="main-button-link relative z-10 font-amazingSlab  items-center gap-2 border-2 border-white hover:bg-white hover:text-black text-white font-bold py-4 px-8 rounded-lg transition-colors duration-300 text-lg block"
            >
              Talk to Our Experts
              {/* <span className="text-xl">→</span> */}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>

  );
}
