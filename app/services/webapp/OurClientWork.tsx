"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const clientProjects = [
  {
    name: "Anythink Media",
    logo: "/images/SVG/Anythink Media.svg",
    description:
      "A tailored digital experience designed to showcase the brand and its offerings. Explore the website preview.",
    video: "/clientwork/anythinkmedia.mp4",
    websiteUrl: "https://anythink.media/",
  },
  {
    name: "Press Bangalore",
    logo: "/images/SVG/Press_Bangalor_logo.svg",
    description:
      "A visually appealing website that effectively communicates the brand’s message and values. Explore the website preview.",
    video: "/clientwork/pressbangalore.mp4",
    websiteUrl: "https://pressbangalore.com/",
  },
  {
    name: "Sammprada",
    logo: "/images/SVG/Sammprada.svg",
    description:
      "A modern website presentation shaped around the brand’s visual identity. Explore the website preview.",
    video: "/clientwork/sammprada.mp4",
    websiteUrl: "https://www.sammprada.com/",
  },
  {
    name: "Shobha Trust",
    logo: "/images/SVG/Shobha.svg",
    description:
      "A refined online presence that brings the company’s work into focus. Explore the website preview.",
    video: "/clientwork/shobha.mp4",
    websiteUrl: "https://shobhatrust.org/",
  },
  {
    name: "The Zen Aura Spa",
    logo: "/images/SVG/The Zen Aura.svg",
    description:
      "A polished web experience created to make the brand easy to discover. Explore the website preview.",
    video: "/clientwork/thezenauraspa.mp4",
    websiteUrl: "https://thezenauraspa.in/",
  },
  {
    name: "Wedtec Events",
    logo: "/images/SVG/wedtech svg.svg",
    description:
      "A polished web experience created to make the brand easy to discover. Explore the website preview.",
    video: "/clientwork/wedtech.mp4",
    websiteUrl: "https://wedtecevents.in/",
  },
];

export default function OurClientWork() {
  const [activeProjectIndex, setActiveProjectIndex] = useState<number | null>(
    null,
  );
  const [isMobile, setIsMobile] = useState(false);
  const compactProjectIndex =
    activeProjectIndex === null
      ? null
      : activeProjectIndex <
          clientProjects.length - (isMobile ? 1 : 2)
        ? activeProjectIndex + (isMobile ? 1 : 2)
        : activeProjectIndex - (isMobile ? 1 : 2);
  const projectColumns = [
    [0, 2],
    [1, 3],
    [4],
    [5]
  ];

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const updateIsMobile = () => setIsMobile(mobileQuery.matches);
    updateIsMobile();
    mobileQuery.addEventListener("change", updateIsMobile);
    return () => mobileQuery.removeEventListener("change", updateIsMobile);
  }, []);

  return (
    <section
      className="mx-auto max-w-screen-xl overflow-hidden px-4 py-16 font-amazingSlab md:px-8"
    >
      <h2 className="mb-10 text-center text-3xl font-bold text-[#0066FF] md:text-5xl">
        Our Client Work
      </h2>

      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
        {projectColumns.map((column, columnIndex) => (
          <div
            key={columnIndex}
            className="contents md:flex md:min-h-[650px] md:flex-col md:gap-8"
          >
            {column.map((index) => (
              <ClientProjectCard
                key={clientProjects[index].name}
                project={clientProjects[index]}
                index={index}
                isExpanded={activeProjectIndex === index}
                isCompact={!isMobile && index === compactProjectIndex}
                isMobile={isMobile}
                onHoverStart={() => setActiveProjectIndex(index)}
                onHoverEnd={() =>
                  setActiveProjectIndex((current) =>
                    current === index ? null : current,
                  )
                }
                onMobileTap={() =>
                  setActiveProjectIndex((current) =>
                    current === index ? null : index,
                  )
                }
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function ClientProjectCard({
  project,
  index,
  isExpanded,
  isCompact,
  isMobile,
  onHoverStart,
  onHoverEnd,
  onMobileTap,
}: {
  project: (typeof clientProjects)[number];
  index: number;
  isExpanded: boolean;
  isCompact: boolean;
  isMobile: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onMobileTap: () => void;
}) {
  const preview = (
    <div
      className={`group relative overflow-hidden rounded-xl bg-black ${
        isExpanded ? "h-full min-h-0" : "aspect-video"
      }`}
    >
      <video
        src={project.video}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={`${project.name} website preview`}
        className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
          isExpanded ? "object-contain" : "object-cover"
        }`}
      />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-8 text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {project.websiteUrl
          ? "Visit live website ↗"
          : "Live website link coming soon"}
      </span>
    </div>
  );
  const mobileOrderClass = [
    "order-1",
    "order-2",
    "order-3",
    "order-4",
    "order-5",
    "order-6",
  ][index];

  return (
    <motion.article
      layout
      animate={{
        height: isMobile || isCompact ? "auto" : isExpanded ? 360 : 280,
        backgroundColor: isExpanded ? "#0066FF" : "#A6A6A6",
      }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      onHoverStart={isMobile || isCompact ? undefined : onHoverStart}
      onHoverEnd={isMobile || isCompact ? undefined : onHoverEnd}
      onTap={isMobile ? onMobileTap : isCompact ? onHoverStart : undefined}
      className={`${mobileOrderClass} grid grid-cols-1 self-start items-center gap-5 overflow-hidden rounded-2xl p-5 text-white shadow-lg md:order-none md:gap-6 md:p-5 ${
        isExpanded || isCompact
          ? `${isExpanded ? "grid-rows-[auto_minmax(0,1fr)]" : ""} md:grid-cols-1`
          : "md:grid-cols-[0.9fr_1.1fr]"
      }`}
    >
      <motion.div
        layout
        className={`flex w-full flex-col ${
          isExpanded
            ? "items-center text-center"
            : "items-center text-center md:items-start md:text-left"
        }`}
      >
        <Image
          src={project.logo}
          alt={`${project.name} logo`}
          width={150}
          height={64}
          className="mb-4 h-12 w-auto object-contain md:h-14"
        />
        <h3 className="mb-2 text-xl font-bold md:text-2xl">{project.name}</h3>
        <p
          className={`max-w-md text-sm leading-relaxed md:text-base ${
            !isExpanded ? "line-clamp-2" : ""
          }`}
        >
          {project.description}
        </p>
      </motion.div>

      {!isCompact && (
        <motion.div
          layout
          className={`w-full ${isExpanded ? "h-full min-h-0" : ""}`}
        >
          {project.websiteUrl ? (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} live website in a new tab`}
              className={isExpanded ? "block h-full min-h-0" : ""}
            >
              {preview}
            </a>
          ) : (
            preview
          )}
        </motion.div>
      )}
    </motion.article>
  );
}
