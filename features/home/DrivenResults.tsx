"use client";

import CustomSection from "@/lib/ui/customSection";
import Header from "@/lib/ui/heading";

const stats = [
  {
    id: 1,
    value: "40+",
    title: "Brands Partnered",
    description:
      "Trusted by startups, SMEs and established businesses across diverse industries.",
    borderGradient:
      "linear-gradient(135deg, #99ccff 0%, #0066ee 50%, #004fb8 100%)",
    textGradient: "linear-gradient(90deg, #99ccff 0%, #0066ee 100%)",
    iconGradient: "linear-gradient(135deg, #66b6ff 0%, #0066ee 100%)",
    accentGradient:
      "linear-gradient(90deg, rgba(0,102,238,0.28), rgba(0,102,238,0.12))",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M17 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M7 21v-2a4 4 0 0 1 3-3.87" />
        <path d="M12 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        <path d="M20 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-10 2a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm10 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-10 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" />
      </svg>
    ),
  },
  {
    id: 2,
    value: "100+",
    title: "Projects Delivered",
    description:
      "Successful campaigns executed with strategy, creativity and precision.",
    borderGradient:
      "linear-gradient(135deg, #99ccff 0%, #0066ee 50%, #004fb8 100%)",
    textGradient: "linear-gradient(90deg, #99ccff 0%, #0066ee 100%)",
    iconGradient: "linear-gradient(135deg, #66b6ff 0%, #0066ee 100%)",
    accentGradient:
      "linear-gradient(90deg, rgba(0,102,238,0.28), rgba(0,102,238,0.12))",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M13 2L5 9l8 4-4 8 7-7 6 2-2-6-7-1Z" />
      </svg>
    ),
  },
  {
    id: 3,
    value: "10+",
    title: "Industries Served",
    description:
      "Experience across healthcare, education, real estate, retail, technology and more.",
    borderGradient:
      "linear-gradient(135deg, #99ccff 0%, #0066ee 50%, #004fb8 100%)",
    textGradient: "linear-gradient(90deg, #99ccff 0%, #0066ee 100%)",
    iconGradient: "linear-gradient(135deg, #66b6ff 0%, #0066ee 100%)",
    accentGradient:
      "linear-gradient(90deg, rgba(0,102,238,0.28), rgba(0,102,238,0.12))",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a20 20 0 0 1 0 20M12 2c3.5 3.5 3.5 11.5 0 15" />
      </svg>
    ),
  },
  {
    id: 4,
    value: "100%",
    title: "Commitment to Growth",
    description:
      "Data-driven strategies focused on measurable results and long-term growth.",
    borderGradient:
      "linear-gradient(135deg, #99ccff 0%, #0066ee 50%, #004fb8 100%)",
    textGradient: "linear-gradient(90deg, #99ccff 0%, #0066ee 100%)",
    iconGradient: "linear-gradient(135deg, #66b6ff 0%, #0066ee 100%)",
    accentGradient:
      "linear-gradient(90deg, rgba(0,102,238,0.28), rgba(0,102,238,0.12))",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M3 17v4h4" />
        <path d="M3 21l6-6 4 4 8-8" />
        <path d="M21 7v4h-4" />
      </svg>
    ),
  },
];

export default function DrivenResults() {
  return (
    <CustomSection sectionId="driven-results" className="py-12 md:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-4 pb-10">
          <p className="text-sm uppercase tracking-[0.35em] text-[#0066ee] md:text-base font-bold ">
            Our Impact
          </p>
          <Header
            name={
              "Trusted by Brands. "
        
            }
            type="h2"
            className="text-4xl font-bold leading-tight text-transparent bg-clip-text text-white md:text-5xl xs:text-2xl"
          />
          <Header
            name={
              
              "Driven by Results."
            }
            type="h2"
            className="text-4xl font-bold leading-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-[#0066ee] md:text-7xl xs:text-3xl"
          />
          <p className="max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
            The confidence of leading brands.The impact of measurable performance.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.id}
              style={{ backgroundImage: item.borderGradient }}
              className="group relative overflow-hidden rounded-[25px] p-[1px] transition duration-500 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(0,0,0,0.35)] "
            >
              <div className="relative overflow-hidden rounded-[24px] h-full bg-[#050409] px-6 py-8 shadow-[0_0_60px_rgba(0,0,0,0.18)] border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 opacity-0 transition duration-500 group-hover:opacity-100" />
                <div className="relative flex h-full flex-col items-center gap-6 text-center">
                  <div
                    style={{ backgroundImage: item.iconGradient }}
                    className="flex h-16 w-16 items-center justify-center rounded-full text-white shadow-[0_18px_45px_-24px_rgba(0,0,0,0.8)]"
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-5xl font-bold leading-none text-white md:text-6xl">
                      {item.value}
                    </p>
                    <p
                      style={{ backgroundImage: item.textGradient }}
                      className="pt-2 text-sm uppercase tracking-[0.35em] bg-clip-text text-transparent font-extrabold"
                    >
                      {item.title}
                    </p>
                  </div>
                  <p className="relative z-10 text-sm leading-6 text-slate-300">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </CustomSection>
  );
}
