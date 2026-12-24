"use client";

import React from "react";
import Image from "next/image";
import Header from "@/lib/ui/heading";

type Brand = {
  title: string;
  iconshaded: string;
  icon: string;
};

const brands: Brand[] = [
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
];

export default function MarqueeLogos() {
  const items = [...brands, ...brands]; // duplicate for seamless scroll

  return (
    <div className="py-8  ">
       <Header name="Loved by Brands. Trusted by Leaders across the globe.
" type="h2" className="text-center lg:text-5xl mb-8 text-4xl  font-amazingSlab font-bold" />
      <div className="max-w-full  overflow-hidden mx-auto">
        <div className="relative h-full">
          <div className="flex items-center h-full" style={{ overflow: "hidden" }}>
       
            <div className="marquee-track flex items-center h-full" aria-hidden="true">
              {items.map((logo: Brand, idx: number) => (
                <div key={`${logo.title}-${idx}`} className="flex items-center justify-center px-6 ">
                  <div className="relative w-36 h-20 md:w-48 md:h-40 ">
                    <Image
                      src={encodeURI(logo.icon)}
                      alt={logo.title}
                      fill
                      style={{ objectFit: 'contain' }}
                      sizes="(max-width: 640px) 150px, (max-width: 768px) 180px, (max-width: 1024px) 200px, 220px"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .marquee-track {
          display: flex;
          gap: 3rem;
          align-items: center;
          animation: marquee 40s linear infinite;
          will-change: transform;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}