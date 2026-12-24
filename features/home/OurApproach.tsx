"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import CustomSection from "@/lib/ui/customSection";
import Box from "@/features/home/Box/Box";
import Header from "@/lib/ui/heading";

const InfoCard = ({ src, heading, content }: { src: string; heading: string; content: string }) => {
  return (
    <div id="our-approach" className="w-full max-w-[320px]">
      <div
        className="relative mt-6 h-48 w-full overflow-hidden rounded-2xl bg-white"
        style={{ border: "2px solid var(--primary-color)" }}
      >
        <Image
          src={src}
          alt={heading}
          fill
          sizes="(max-width: 768px) 100vw, 320px"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div>
        <div className="my-2 flex justify-center font-amazingSlab text-2xl font-bold">
          {heading}
        </div>
        <div className="mx-auto max-w-72 whitespace-pre-wrap text-center font-amazingSlab text-base font-normal text-white">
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
      "We dive deep into understanding your brand essence, mission & vision.",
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
  return (
    <CustomSection sectionId="our-approach-side" className="relative">
      <div className="relative w-full">
           <Header
                        name="Our Approach"
                        type="h2"
                        className="text-center text-4xl lg:hidden block"
                      />
        <Box />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="flex flex-wrap justify-center gap-8 px-10 py-4 lg:hidden"
        >
          {infoCards.map((card) => (
            <InfoCard
              key={card.heading}
              src={card.src}
              heading={card.heading}
              content={card.content}
            />
          ))}
        </motion.div>
      </div>
    </CustomSection>
  );
}
