"use client";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import React, { useRef } from "react";
import useWindowSize from "@/lib/function/useWindowSize";
interface Props extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  sectionId: string;
}

export default function CustomSection({ children, sectionId, ...rest }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref);

  return (
    <OverLaySection
      ref={ref}
      isInView={isInView}
      sectionId={sectionId}
      {...rest}
    >
      {children}
    </OverLaySection>
  );
}

interface OverLayProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  ref: React.RefObject<HTMLDivElement | null>;
  isInView: boolean;
  sectionId: string;
}

const OverLaySection = ({
  children,
  ref,
  isInView,
  sectionId,
  ...rest
}: OverLayProps) => {
  const initial = (x: number) => ({ x: x, opacity: 0, width: 0, y: x });
  const { width } = useWindowSize();
  return (
    <div
      id={sectionId}
      className={`max-h-screen-[100vh] relative ${rest.className}`}
      ref={ref}
    >
      <motion.div
        className="absolute  top-6 -left-2 w-[120px] h-[400px] md:w-[400px] xs:w-[100px] -z-10 mt-[20px] "
        initial={initial(-100)}
        animate={
          isInView
            ? { x: 0, opacity: 1, width: width > 800 ? 250 : 100 }
            : initial(-100)
        }
        transition={{ duration: 0.4, ease: "easeOut" }}
        id="custom-section"
      >
        <Image
          src="/images/aboutCompany/rectangle1.svg"
          alt="rectangle1"
          layout="fill"
          className="-z-10"
        />
      </motion.div>
      {children}
      <motion.div
        className="absolute bottom-[100px] -right-8  w-[120px] h-[400px] md:w-[400px] -z-10 "
        initial={initial(100)}
        animate={
          isInView
            ? {
                x: -20,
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
          alt="rectangle2"
          layout="fill"
          className="-z-10"
        />
      </motion.div>
    </div>
  );
};
