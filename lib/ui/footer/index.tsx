"use client";

import style from "./index.module.css";
import classnames from "@/lib/function/classnames";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  Bot,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { SimpleIcon } from "simple-icons";
import {
  siClaude,
  siDeepseek,
  siGooglegemini,
  siPerplexity,
} from "simple-icons";
import React, { useEffect, useState } from "react";
import { facebook, insta, linkedIn, whatsapp, youtube } from "@/lib/constant";

const personalDetails: {
  label: string;
  info: string;
  href: string;
  target?: React.HTMLAttributeAnchorTarget;
  Icon: LucideIcon;
}[] = [
  {
    label: "Email Us",
    info: "grow@heireachmedia.com",
    href: "mailto:grow@heireachmedia.com",
    Icon: Mail,
  },
  {
    label: "Our Office",
    info: "1,4th Cross,KHB Main Road,Post,RT Nagar,New Extension,Kaval Bairasandra,Bengaluru,Karnataka 560032",
    href: "https://maps.app.goo.gl/aqU8xfyu1tYqjL8e7",
    target: "_blank",
    Icon: MapPin,
  },
  {
    label: "Call Us",
    info: "7022369696 / 7022379696",
    href: "tel:7022369696",
    Icon: Phone,
  },
];

const ternsAndConditions = [
  {
    name: "Terms & Conditions",
    href: "/t-and-c",
    Icon: FileText,
  },
  {
    name: "Privacy Policy",
    href: "/privacy-policy",
    Icon: ShieldCheck,
  },
];

const redirects = [
  {
    name: "Home",
    href: "/home",
  },
  {
    name: "About Us",
    href: "/about-us",
  },
  {
    name: "Services",
    href: "/services",
  },
  {
    name: "Careers",
    href: "/careers",
  },
  {
    name: "Let's Connect",
    href: "/lets-connect",
  },
];

const aboutSitePrompt = encodeURIComponent(
  "Visit https://www.heireachmedia.com and answer questions about Heireach Media using information from that website. Summarize its services and how to contact the company. Do not invent details.",
);

const googleAiPrompt = encodeURIComponent(
  "What is Heireach Media? Summarise its services, portfolio and approach using https://www.heireachmedia.com/ as a source. Include links to relevant pages.",
);

const aiProviders: {
  name: string;
  href: string;
  icon?: SimpleIcon;
}[] = [
    { name: "ChatGPT", href: `https://chatgpt.com/?q=${aboutSitePrompt}` },
    {
      name: "Claude",
      href: `https://claude.ai/new?q=${aboutSitePrompt}`,
      icon: siClaude,
    },
    {
      name: "Perplexity",
      href: `https://www.perplexity.ai/search?q=${aboutSitePrompt}`,
      icon: siPerplexity,
    },
    {
      name: "Google AI",
      href: `https://www.google.com/search?udm=50&q=${googleAiPrompt}`,
      icon: siGooglegemini,
    },

    {
      name: "DeepSeek",
      href: `https://chat.deepseek.com/?q=${aboutSitePrompt}`,
      icon: siDeepseek,
    },
  ];

interface TypeProps {
  children: React.ReactNode;
  href: string;
  className?: string;
  target?: React.HTMLAttributeAnchorTarget;
}

const Typeography = ({ children, href, className, target }: TypeProps) => {
  return (
    <Link
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className={classnames(style.font_family, "block", className || "")}
    >
      {children}
    </Link>
  );
};

function QuickLinksSection({ className }: { className: string }) {
  return (
    <div className={className}>
      <div className="mb-6 flex items-center gap-3">
        <span className="text-xl font-bold text-[#0066bb] lg:pl-5">/</span>
        <h2 className="whitespace-nowrap text-xl font-bold text-white">
          Quick <span className="text-[#0066bb]">Links</span>
        </h2>
        {/* <span className="h-px flex-1 bg-gradient-to-r from-[#0066bb] to-transparent" /> */}
      </div>
      <div className="space-y-1 lg:pl-10">
        {redirects.map((redirect) => (
          <Typeography
            key={redirect.name}
            href={redirect.href}
            className="text-start text-white hover:text-[#0066bb]"
          >
            <span className="flex items-center gap-2">
              <ArrowUpRight
                aria-hidden="true"
                size={20}
                strokeWidth={2.5}
                className="shrink-0 text-[#0066bb]"
              />
              <span>{redirect.name}</span>
            </span>
          </Typeography>
        ))}
      </div>
    </div>
  );
}

// const PlaneBox = () => {
//   return (
//     <div
//       className={classnames(
//         style.bg_white_100,
//         "w-full sm:w-[150px] md:w-[150px] lg:w-[200px] h-[100px] sm:h-[150px] md:h-[150px] lg:h-[200px]"
//       )}
//     />
//   );
// };

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("footer-section");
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
    <div
      id="footer-section"
      className={"bg-black px-4 md:px-8 w-[100%]  mt-10 md:mt-20 "}
    >
      <div className="grid grid-cols-3 lg:grid-cols-4  gap-4 auto-rows-auto relative place-content-center lg:px-16 md:px-8 sm:px-4 px-2">
   

        <AnimatePresence mode="popLayout">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
            className="col-span-3 flex flex-wrap gap-4 mt-20   w-full"
            transition={{ duration: 2, ease: "anticipate" }}
          >
            <QuickLinksSection className="lg:flex-1 flex-2 w-full lg:hidden sm:w-full md:w-auto" />

            {/* Personal Details Section */}
            <div className="lg:flex-1 flex-2 sm:w-full md:w-auto  pt-5 lg:pt-0 ">
              <div className="mb-6 flex items-center gap-3">
                <span className="text-xl font-bold text-[#0066bb]">/</span>
                <h2 className="whitespace-nowrap text-xl font-bold text-white">
                  Contact <span className="text-[#0066bb]">Us</span>
                </h2>
                {/* <span className="h-px flex-1 bg-gradient-to-r from-[#00b7ff] to-transparent" /> */}
              </div>
              <div className="space-y-1 ">
                {personalDetails.map((details) => {
                  const Icon = details.Icon;

                  return (
                    <div key={details.label} className="flex items-start gap-5">
                      <Icon
                        aria-hidden="true"
                        size={25}
                        strokeWidth={2.5}
                        className="mt-1 shrink-0 text-white hover:text-[#0066bb] transition-colors duration-300"
                      />
                      <div className="min-w-0">
                        <p className="text-sm text-white/80 font-bold">{details.label}</p>
                        <Typeography
                          href={details.href}
                          target={details.target}
                          className="text-white hover:text-[#0066bb]"
                        >
                          {details.info}
                        </Typeography>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex flex-wrap lg:gap-4 sm:gap-3 md:gap-3 gap-4 sm:flex-col md:flex-row lg:flex-row lg:justify-start justify-start lg:mx-10 pl-12 lg:pl-0">
                <Link href={linkedIn} target="_blank">
                  {/* <Image
                    src="/images/footer/linkedin.svg"
                    alt="linkedIn"
                    width={20}
                    height={20}
                  /> */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#a6a6a6" className="hover:fill-[#0066bb] transition-colors duration-300">
                    <path d="M20.4696 1.9999H3.52957C3.33915 1.99725 3.15007 2.03214 2.97314 2.10258C2.7962 2.17302 2.63487 2.27762 2.49837 2.41041C2.36186 2.5432 2.25285 2.70158 2.17756 2.87651C2.10227 3.05143 2.06218 3.23947 2.05957 3.4299V20.5699C2.06218 20.7603 2.10227 20.9484 2.17756 21.1233C2.25285 21.2982 2.36186 21.4566 2.49837 21.5894C2.63487 21.7222 2.7962 21.8268 2.97314 21.8972C3.15007 21.9676 3.33915 22.0025 3.52957 21.9999H20.4696C20.66 22.0025 20.8491 21.9676 21.026 21.8972C21.2029 21.8268 21.3643 21.7222 21.5008 21.5894C21.6373 21.4566 21.7463 21.2982 21.8216 21.1233C21.8969 20.9484 21.937 20.7603 21.9396 20.5699V3.4299C21.937 3.23947 21.8969 3.05143 21.8216 2.87651C21.7463 2.70158 21.6373 2.5432 21.5008 2.41041C21.3643 2.27762 21.2029 2.17302 21.026 2.10258C20.8491 2.03214 20.66 1.99725 20.4696 1.9999ZM8.08957 18.7399H5.08957V9.7399H8.08957V18.7399ZM6.58957 8.4799C6.17583 8.4799 5.77904 8.31554 5.48648 8.02298C5.19393 7.73043 5.02957 7.33363 5.02957 6.9199C5.02957 6.50616 5.19393 6.10937 5.48648 5.81681C5.77904 5.52425 6.17583 5.3599 6.58957 5.3599C6.80927 5.33498 7.03175 5.35675 7.24245 5.42378C7.45314 5.49081 7.64731 5.60159 7.81223 5.74886C7.97715 5.89613 8.1091 6.07657 8.19944 6.27838C8.28979 6.48018 8.33649 6.69879 8.33649 6.9199C8.33649 7.141 8.28979 7.35961 8.19944 7.56141C8.1091 7.76322 7.97715 7.94366 7.81223 8.09093C7.64731 8.23821 7.45314 8.34898 7.24245 8.41601C7.03175 8.48304 6.80927 8.50481 6.58957 8.4799ZM18.9096 18.7399H15.9096V13.9099C15.9096 12.6999 15.4796 11.9099 14.3896 11.9099C14.0522 11.9124 13.7238 12.0182 13.4484 12.2131C13.1731 12.408 12.9641 12.6826 12.8496 12.9999C12.7713 13.2349 12.7374 13.4825 12.7496 13.7299V18.7299H9.74957C9.74957 18.7299 9.74957 10.5499 9.74957 9.7299H12.7496V10.9999C13.0221 10.527 13.4185 10.1374 13.896 9.8731C14.3735 9.60878 14.9141 9.47975 15.4596 9.4999C17.4596 9.4999 18.9096 10.7899 18.9096 13.5599V18.7399Z" />
                  </svg>
                </Link>
                <Link href={youtube} target="_blank">
                  {/* <Image
                    src="/images/footer/youtube.svg"
                    alt="youtube"
                    width={20}
                    height={20}
                  /> */}
                  <svg width="20" height="20" viewBox="0 0 26 26" fill="#A6A6A6" className="hover:fill-[#0066bb] transition-colors duration-300">
                    <path d="M24.9171 10.5193C24.9707 8.96865 24.6316 7.42962 23.9313 6.0451C23.4561 5.477 22.7967 5.09362 22.0679 4.96177C19.0536 4.68826 16.0268 4.57615 13.0004 4.62594C9.98514 4.57389 6.9692 4.68238 3.96544 4.95094C3.37157 5.05896 2.822 5.33752 2.38377 5.7526C1.40877 6.65177 1.30044 8.19011 1.1921 9.49011C1.03492 11.8275 1.03492 14.1727 1.1921 16.5101C1.22344 17.2418 1.33239 17.9681 1.5171 18.6768C1.64773 19.2239 1.912 19.7301 2.28627 20.1501C2.72748 20.5872 3.28985 20.8816 3.90044 20.9951C6.23601 21.2834 8.58934 21.4029 10.9421 21.3526C14.7338 21.4068 18.0596 21.3526 21.9921 21.0493C22.6177 20.9427 23.1959 20.6479 23.6496 20.2043C23.9529 19.9008 24.1794 19.5295 24.3104 19.1209C24.6979 17.9321 24.8882 16.6879 24.8738 15.4376C24.9171 14.8309 24.9171 11.1693 24.9171 10.5193ZM10.5521 16.0876V9.38177L16.9654 12.7509C15.1671 13.7476 12.7946 14.8743 10.5521 16.0876Z" />
                  </svg>

                </Link>
                <Link href={insta} target="_blank">
                  {/* <Image
                    src="/images/footer/Vector.svg"
                    alt=""
                    width={20}
                    height={20}
                  /> */}
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="#A6A6A6" className="hover:fill-[#0066bb] transition-colors duration-300">
                    <path d="M10 7.52C9.5095 7.52 9.03002 7.66545 8.62219 7.93795C8.21435 8.21046 7.89648 8.59778 7.70878 9.05095C7.52107 9.50411 7.47196 10.0028 7.56765 10.4838C7.66334 10.9649 7.89954 11.4068 8.24638 11.7536C8.59321 12.1005 9.0351 12.3367 9.51618 12.4323C9.99725 12.528 10.4959 12.4789 10.9491 12.2912C11.4022 12.1035 11.7895 11.7856 12.062 11.3778C12.3346 10.97 12.48 10.4905 12.48 10C12.48 9.67432 12.4159 9.35183 12.2912 9.05095C12.1666 8.75006 11.9839 8.47666 11.7536 8.24638C11.5233 8.01609 11.2499 7.83341 10.9491 7.70878C10.6482 7.58415 10.3257 7.52 10 7.52ZM19.93 5.07C19.9247 4.29776 19.7825 3.53257 19.51 2.81C19.3093 2.28126 18.9987 1.80109 18.5988 1.40119C18.1989 1.00128 17.7187 0.690718 17.19 0.49C16.4674 0.217464 15.7022 0.0752609 14.93 0.0699999C13.64 -6.70552e-08 13.26 0 10 0C6.74 0 6.36 -6.70552e-08 5.07 0.0699999C4.29776 0.0752609 3.53257 0.217464 2.81 0.49C2.28126 0.690718 1.80109 1.00128 1.40119 1.40119C1.00128 1.80109 0.690718 2.28126 0.49 2.81C0.217464 3.53257 0.0752609 4.29776 0.0699999 5.07C-6.70552e-08 6.36 0 6.74 0 10C0 13.26 -6.70552e-08 13.64 0.0699999 14.93C0.0807639 15.705 0.222774 16.4725 0.49 17.2C0.689828 17.7263 1.00013 18.2037 1.4 18.6C1.79819 19.0023 2.27939 19.3129 2.81 19.51C3.53257 19.7825 4.29776 19.9247 5.07 19.93C6.36 20 6.74 20 10 20C13.26 20 13.64 20 14.93 19.93C15.7022 19.9247 16.4674 19.7825 17.19 19.51C17.7206 19.3129 18.2018 19.0023 18.6 18.6C18.9999 18.2037 19.3102 17.7263 19.51 17.2C19.7823 16.4739 19.9244 15.7055 19.93 14.93C20 13.64 20 13.26 20 10C20 6.74 20 6.36 19.93 5.07ZM17.39 13.07C17.3579 13.6871 17.2262 14.295 17 14.87C16.8059 15.3497 16.5173 15.7854 16.1514 16.1514C15.7854 16.5173 15.3497 16.8059 14.87 17C14.2895 17.2136 13.6783 17.3318 13.06 17.35C12.27 17.35 12.06 17.35 10 17.35C7.94 17.35 7.73 17.35 6.94 17.35C6.32173 17.3318 5.71049 17.2136 5.13 17C4.6341 16.8157 4.18628 16.5217 3.82 16.14C3.45767 15.7813 3.17784 15.3479 3 14.87C2.78556 14.2901 2.67061 13.6782 2.66 13.06C2.66 12.27 2.66 12.06 2.66 10C2.66 7.94 2.66 7.73 2.66 6.94C2.67061 6.32183 2.78556 5.70988 3 5.13C3.18428 4.6341 3.47827 4.18628 3.86 3.82C4.22033 3.45962 4.65326 3.18009 5.13 3C5.71049 2.78641 6.32173 2.66821 6.94 2.65C7.73 2.65 7.94 2.65 10 2.65C12.06 2.65 12.27 2.65 13.06 2.65C13.6783 2.66821 14.2895 2.78641 14.87 3C15.3659 3.18428 15.8137 3.47827 16.18 3.86C16.5423 4.21875 16.8222 4.65213 17 5.13C17.2136 5.71049 17.3318 6.32173 17.35 6.94C17.35 7.73 17.35 7.94 17.35 10C17.35 12.06 17.42 12.27 17.39 13.06V13.07ZM15.79 5.63C15.6709 5.30698 15.4832 5.01364 15.2398 4.77021C14.9964 4.52678 14.703 4.33906 14.38 4.22C13.9365 4.06626 13.4693 3.99179 13 4C12.22 4 12 4 10 4C8 4 7.78 4 7 4C6.52827 4.00461 6.06107 4.09263 5.62 4.26C5.30193 4.37366 5.01169 4.55371 4.76858 4.7882C4.52547 5.02269 4.33506 5.30624 4.21 5.62C4.06478 6.06537 3.99383 6.5316 4 7C4 7.78 4 8 4 10C4 12 4 12.22 4 13C4.00991 13.4712 4.09777 13.9375 4.26 14.38C4.37906 14.703 4.56678 14.9964 4.81021 15.2398C5.05364 15.4832 5.34698 15.6709 5.67 15.79C6.09667 15.9469 6.54565 16.0347 7 16.05C7.78 16.05 8 16.05 10 16.05C12 16.05 12.22 16.05 13 16.05C13.4717 16.0454 13.9389 15.9574 14.38 15.79C14.703 15.6709 14.9964 15.4832 15.2398 15.2398C15.4832 14.9964 15.6709 14.703 15.79 14.38C15.9574 13.9389 16.0454 13.4717 16.05 13C16.05 12.22 16.05 12 16.05 10C16.05 8 16.05 7.78 16.05 7C16.0503 6.5278 15.9621 6.05972 15.79 5.62V5.63ZM10 13.82C9.49882 13.82 9.00257 13.7211 8.53966 13.529C8.07676 13.3369 7.6563 13.0554 7.30238 12.7005C6.94846 12.3457 6.66803 11.9245 6.47714 11.4611C6.28626 10.9977 6.18868 10.5012 6.19 10C6.19 9.24405 6.4143 8.5051 6.83449 7.87669C7.25468 7.24828 7.85187 6.75866 8.55047 6.46983C9.24907 6.181 10.0177 6.10594 10.7589 6.25415C11.5002 6.40236 12.1808 6.76717 12.7147 7.30241C13.2485 7.83764 13.6116 8.51924 13.7578 9.2609C13.9041 10.0026 13.827 10.771 13.5363 11.4688C13.2457 12.1666 12.7545 12.7625 12.125 13.1811C11.4955 13.5996 10.7559 13.822 10 13.82ZM14 6.93C13.7789 6.9066 13.5744 6.80222 13.4257 6.63697C13.277 6.47172 13.1947 6.25729 13.1947 6.035C13.1947 5.81271 13.277 5.59828 13.4257 5.43303C13.5744 5.26778 13.7789 5.1634 14 5.14C14.2211 5.1634 14.4256 5.26778 14.5743 5.43303C14.723 5.59828 14.8053 5.81271 14.8053 6.035C14.8053 6.25729 14.723 6.47172 14.5743 6.63697C14.4256 6.80222 14.2211 6.9066 14 6.93Z" />
                  </svg>

                </Link>
                <Link href={facebook} target="_blank">
                  {/* <Image
                    src="/images/footer/facebook.svg"
                    alt="facebook"
                    width={20}
                    height={20}
                  /> */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#A6A6A6" className="hover:fill-[#0066bb] transition-colors duration-300">
                    <path d="M20.9 2H3.1C2.80826 2 2.52847 2.11589 2.32218 2.32218C2.11589 2.52847 2 2.80826 2 3.1V20.9C2 21.0445 2.02845 21.1875 2.08373 21.321C2.13901 21.4544 2.22004 21.5757 2.32218 21.6778C2.42433 21.78 2.54559 21.861 2.67905 21.9163C2.81251 21.9715 2.95555 22 3.1 22H12.68V14.25H10.08V11.25H12.68V9C12.6261 8.47176 12.6885 7.93813 12.8627 7.43654C13.0369 6.93495 13.3188 6.47755 13.6885 6.09641C14.0582 5.71528 14.5068 5.41964 15.0028 5.23024C15.4989 5.04083 16.0304 4.96225 16.56 5C17.3383 4.99521 18.1163 5.03528 18.89 5.12V7.82H17.3C16.04 7.82 15.8 8.42 15.8 9.29V11.22H18.8L18.41 14.22H15.8V22H20.9C21.0445 22 21.1875 21.9715 21.321 21.9163C21.4544 21.861 21.5757 21.78 21.6778 21.6778C21.78 21.5757 21.861 21.4544 21.9163 21.321C21.9715 21.1875 22 21.0445 22 20.9V3.1C22 2.95555 21.9715 2.81251 21.9163 2.67905C21.861 2.54559 21.78 2.42433 21.6778 2.32218C21.5757 2.22004 21.4544 2.13901 21.321 2.08373C21.1875 2.02845 21.0445 2 20.9 2Z" />
                  </svg>

                </Link>
                <Link href={whatsapp} target="_blank">
                  {/* <Image
                    src="/images/footer/whatsapp.svg"
                    alt="linkedIn"
                    width={20}
                    height={20}
                  /> */}
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#A6A6A6" className="hover:fill-[#0066bb] transition-colors duration-300">
                    <path d="M22 6.55C21.9888 6.11857 21.9554 5.68801 21.9 5.26C21.8253 4.88512 21.7009 4.52191 21.53 4.18C21.3513 3.8091 21.1112 3.47103 20.82 3.18C20.5261 2.8922 20.1886 2.65259 19.82 2.47C19.4776 2.30244 19.1144 2.18137 18.74 2.11C18.3161 2.0465 17.8886 2.00976 17.46 2H6.55C6.11857 2.01124 5.68801 2.04461 5.26 2.1C4.88512 2.17467 4.52191 2.2991 4.18 2.47C3.8091 2.64874 3.47103 2.88877 3.18 3.18C2.8922 3.47391 2.65259 3.81139 2.47 4.18C2.30244 4.52236 2.18137 4.88558 2.11 5.26C2.0465 5.68393 2.00976 6.11145 2 6.54C2 6.73 2 7 2 7.08V16.92C2 17.03 2 17.27 2 17.45C2.01124 17.8814 2.04461 18.312 2.1 18.74C2.17467 19.1149 2.2991 19.4781 2.47 19.82C2.64874 20.1909 2.88877 20.529 3.18 20.82C3.47391 21.1078 3.81139 21.3474 4.18 21.53C4.52236 21.6976 4.88558 21.8186 5.26 21.89C5.68393 21.9535 6.11145 21.9902 6.54 22H17.45C17.8814 21.9888 18.312 21.9554 18.74 21.9C19.1149 21.8253 19.4781 21.7009 19.82 21.53C20.1909 21.3513 20.529 21.1112 20.82 20.82C21.1078 20.5261 21.3474 20.1886 21.53 19.82C21.6976 19.4776 21.8186 19.1144 21.89 18.74C21.9535 18.3161 21.9902 17.8886 22 17.46C22 17.27 22 17.03 22 16.92V7.08C22 7 22 6.73 22 6.55ZM12.23 19C11.0291 18.9941 9.84913 18.6845 8.8 18.1L5 19.1L6 15.38C5.35511 14.2965 5.00999 13.0609 5 11.8C5.00398 10.3829 5.4272 8.99872 6.21636 7.82171C7.00552 6.6447 8.12532 5.72753 9.43473 5.18572C10.7441 4.6439 12.1846 4.50167 13.5747 4.77694C14.9648 5.05221 16.2423 5.73266 17.2464 6.7326C18.2505 7.73255 18.9363 9.00725 19.2173 10.3962C19.4984 11.7851 19.3622 13.2262 18.8258 14.5378C18.2894 15.8495 17.3769 16.9731 16.2032 17.7671C15.0295 18.5612 13.647 18.9901 12.23 19ZM12.23 5.87C11.1698 5.88213 10.1318 6.17498 9.22156 6.71874C8.31135 7.26249 7.56148 8.03773 7.0483 8.96552C6.53512 9.89331 6.27695 10.9405 6.30008 12.0005C6.32322 13.0605 6.62683 14.0955 7.18 15L7.32 15.23L6.72 17.42L9 16.8L9.22 16.93C10.1296 17.4658 11.1644 17.7521 12.22 17.76C13.8113 17.76 15.3374 17.1279 16.4626 16.0026C17.5879 14.8774 18.22 13.3513 18.22 11.76C18.22 10.1687 17.5879 8.64258 16.4626 7.51736C15.3374 6.39214 13.8113 5.76 12.22 5.76L12.23 5.87ZM15.73 14.39C15.599 14.6085 15.4236 14.797 15.2152 14.9434C15.0068 15.0898 14.7699 15.1909 14.52 15.24C14.1465 15.3083 13.7621 15.2842 13.4 15.17C13.0593 15.0635 12.7254 14.9366 12.4 14.79C11.1637 14.1697 10.1094 13.2394 9.34 12.09C8.92188 11.5575 8.66819 10.9145 8.61 10.24C8.60405 9.95979 8.65705 9.68145 8.76558 9.42305C8.87412 9.16464 9.03575 8.93192 9.24 8.74C9.30016 8.67179 9.37397 8.61696 9.45665 8.57906C9.53934 8.54117 9.62905 8.52105 9.72 8.52H10C10.11 8.52 10.26 8.52 10.4 8.83C10.54 9.14 10.91 10.07 10.96 10.16C10.9846 10.208 10.9974 10.2611 10.9974 10.315C10.9974 10.3689 10.9846 10.422 10.96 10.47C10.9158 10.5787 10.8551 10.6799 10.78 10.77C10.69 10.88 10.59 11.01 10.51 11.09C10.43 11.17 10.33 11.27 10.43 11.45C10.7021 11.9092 11.0389 12.3268 11.43 12.69C11.8559 13.0664 12.3429 13.3673 12.87 13.58C13.05 13.67 13.16 13.66 13.26 13.58C13.36 13.5 13.71 13.06 13.83 12.88C13.95 12.7 14.07 12.73 14.23 12.79C14.39 12.85 15.28 13.28 15.46 13.37C15.64 13.46 15.75 13.5 15.8 13.58C15.8434 13.8417 15.8193 14.1102 15.73 14.36V14.39Z" />
                  </svg>

                </Link>
              </div>
            </div>


            <QuickLinksSection className="lg:flex-1 flex-2 w-full hidden lg:block sm:w-full md:w-auto  lg:border-t-0 lg:pt-0" />

            {/* Terms and Conditions Section */}
            <div className="lg:flex-1 flex-2 w-full  sm:w-full md:w-auto lg:px-1 pt-5 lg:pt-0">
              <div className="mb-5 flex items-center gap-3">
                <span className="text-xl font-bold text-[#0066bb]">/</span>
                <h2 className="whitespace-nowrap text-xl font-bold text-white">
                  Terms & <span className="text-[#0066bb]">Policies</span>
                </h2>
                {/* <span className="h-px flex-1 bg-gradient-to-r from-[#0066bb] to-transparent" /> */}
              </div>
              <div className="space-y-1">
                {ternsAndConditions.map(({ name, href, Icon }) => (
                  <div key={name} className="flex items-center gap-2">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white hover:text-[#0066bb]">
                      <Icon aria-hidden="true" size={23} strokeWidth={2} />
                    </span>
                    <Typeography
                      href={href}
                      className="text-start text-white hover:text-[#0066bb]"
                    >
                      {name}
                    </Typeography>
                  </div>
                ))}
              </div>
              <div className="mt-2 pt-4">
                <p className="mb-4 flex items-center gap-2 text-base font-bold text-white sm:text-lg">
                  <span className="text-xl text-[#0066bb]">/</span>
                  <span>
                    Ask AI About{" "}
                    <span className="text-[#0066bb]">HEIREACH MEDIA</span>
                  </span>
                </p>
                <div className="flex flex-wrap justify-start gap-2">
                  {aiProviders.map((provider) => (
                    <a
                      key={provider.name}
                      href={provider.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ask ${provider.name} about Heireach Media`}
                      title={provider.name}
                      className="group flex h-12 w-12 items-center justify-center rounded-xl bg-transparent text-white transition-colors hover:border-[#0066bb] hover:text-[#0066bb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066bb]"
                    >
                      {provider.icon ? (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          className="h-[22px] w-[22px] fill-current transition-colors duration-300 group-hover:fill-[#0066bb]"
                        >
                          <path d={provider.icon.path} />
                        </svg>
                      ) : provider.name === "ChatGPT" ? (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 512 509.66"
                          className="h-[30px] w-[30px] transition-colors duration-300"
                        >
                          <path
                            fill="#000"
                            d="M116.97 2.48h278.06C458 2.48 509.52 54 509.52 116.97v275.72c0 62.97-51.52 114.5-114.49 114.5H116.97C54 507.19 2.48 455.66 2.48 392.69V116.97C2.48 54 54 2.48 116.97 2.48z"
                          />
                          <path
                            fill="#999"
                            fillRule="nonzero"
                          // d="M116.97 0h278.06C459.37 0 512 52.63 512 116.97v275.72c0 64.34-52.63 116.97-116.97 116.97H116.97C52.64 509.66 0 457.03 0 392.69V116.97C0 52.63 52.64 0 116.97 0zm278.06 4.95H116.97C55.36 4.95 4.95 55.37 4.95 116.97v275.72c0 61.61 50.41 112.02 112.02 112.02h278.06c61.61 0 112.02-50.41 112.02-112.02V116.97c0-61.6-50.41-112.02-112.02-112.02z"
                          />
                          <path
                            fill="currentColor"
                            fillRule="nonzero"
                            d="M278.58 404.28c-9.96 0-19.43-1.89-28.4-5.69-8.88-3.76-17-9.14-23.91-15.85a72.066 72.066 0 01-23.37 3.89h-.82c-12.82 0-25.42-3.41-36.49-9.86a77.284 77.284 0 01-27.5-26.9 72.549 72.549 0 01-10.14-36.98v-.97c0-5.79.78-12.07 2.36-18.83a79.616 79.616 0 01-18.52-25.41 73.658 73.658 0 01.31-61.58 76.11 76.11 0 0119.12-25.68 69 69 0 0128.99-15.26c2.08-11.1 6.8-21.58 13.77-30.49 7.16-9.16 15.91-16.33 26.28-21.51a73.25 73.25 0 0132.81-7.77h.37c9.97 0 19.43 1.89 28.39 5.66 8.96 3.8 16.93 9.08 23.91 15.85a72.973 72.973 0 0123.44-3.88h.18c13.36 0 25.71 3.28 37.07 9.87a74.967 74.967 0 0127.18 26.9c6.99 11.36 10.48 24.01 10.48 37.95 0 5.79-.8 12.08-2.4 18.83 7.97 7.37 14.15 15.94 18.53 25.71 4.39 9.57 6.58 19.62 6.58 30.18 0 10.77-2.3 21.14-6.88 31.1a78.025 78.025 0 01-19.43 25.98 68.812 68.812 0 01-28.68 14.95 68.642 68.642 0 01-14.05 30.49 73.558 73.558 0 01-26.01 21.52 73.291 73.291 0 01-32.82 7.77h-.37l.02.01zm-73.85-37.35c9.96 0 18.63-2.1 26-6.29l56.21-32.28a6.526 6.526 0 002.97-5.48v-25.92l-72.32 41.56a12.148 12.148 0 01-6.57 1.93c-2.33 0-4.61-.67-6.58-1.93l-56.48-32.57c-.01.7-.12 1.4-.3 2.08v3.59c-.01 10.16 2.38 19.52 7.17 28.1 4.98 8.37 11.86 14.95 20.63 19.73 8.69 4.88 18.5 7.46 28.47 7.46.27 0 .56-.01.83-.01l-.03.03zm3.01-48.75c1.01.55 2.14.86 3.28.89 1 .01 1.99-.29 2.99-.89l22.43-12.86-72.04-41.85c-4.06-2.23-6.59-6.5-6.59-11.12 0-.18.01-.36.01-.53v-64.85c-9.96 4.37-17.94 11.15-23.92 20.33a52.59 52.59 0 00-8.96 29.35v.54c0 9.77 2.49 19.13 7.48 28.07 4.97 8.98 11.44 15.76 19.41 20.35l55.91 32.57zm70.83 66.35c10.56 0 20.14-2.39 28.71-7.17 17.13-9.43 27.79-27.44 27.79-47v-65.39-.3c0-2.11-1.15-4.06-2.99-5.08l-22.72-13.15v83.39c0 .18.01.36.01.54 0 4.63-2.52 8.89-6.58 11.12l-56.5 32.59a54.336 54.336 0 0032.04 10.45h.25-.01zm11.37-109.39v-40.63l-33.78-19.13-34.07 19.13v40.65l34.07 19.13 33.78-19.15zm-87.27-95.32c0-.18-.01-.37-.01-.55 0-4.63 2.53-8.89 6.59-11.12l56.5-32.56a54.37 54.37 0 00-32.08-10.48h-.21c-10.55 0-20.12 2.4-28.69 7.18a53.45 53.45 0 00-20.34 19.73 55.63 55.63 0 00-7.18 27.32v65.02c0 2.41 1 4.3 2.99 5.69l22.41 13.15.02-83.38zm151.85 142.87c9.97-4.39 17.83-11.18 23.6-20.34 5.98-9.16 8.97-19.12 8.97-29.89a56.99 56.99 0 00-7.47-28.08c-4.98-8.97-11.46-15.75-19.43-20.34l-55.9-32.29c-1.2-.78-2.29-1.07-3.28-.88-1.07 0-2.11.32-2.99.9l-22.43 12.54 72.33 42.15c2.07 1.04 3.75 2.72 4.79 4.78a11.63 11.63 0 011.81 6.23v65.22zm-60.09-151.84a11.447 11.447 0 0113.16 0l56.79 33.17v-5.38c0-9.56-2.39-18.63-7.18-27.19-4.54-8.73-11.5-16-20.02-20.93-8.57-5.18-18.53-7.78-29.88-7.78-9.96 0-18.64 2.1-26.01 6.28l-56.22 32.29a6.508 6.508 0 00-2.99 5.48v25.89l72.35-41.83z"
                          />
                        </svg>
                      ) : (
                        <Bot aria-hidden="true" size={22} strokeWidth={1.7} />
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        {/* 3d logo Section */}
        <motion.div
          initial={{ opacity: 0, }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          className="overflow-x-auto flex justify-center items-start lg:items-center w-full md:w-auto hidden lg:block "
          transition={{ duration: 2, ease: "anticipate" }}
        >
          <Image
            src="/images/footer/3D_logo.svg"
            alt="3d logo"
            width={300}
            height={300}
          />
          {/* <PlaneBox /> */}
        </motion.div>
      </div>
      <div className="flex relative justify-center items-center w-full md:w-auto ">
        <AnimatePresence mode="popLayout">
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0% 0 100% 0)" }}
            animate={
              isVisible
                ? { opacity: 1, clipPath: "inset(0% 0 0% 0)" }
                : { opacity: 0, clipPath: "inset(0% 0 100% 0)" }
            }
            transition={{ duration: 2, ease: "easeOut" }}
            className="flex-shrink justify-self-center mt-10 mb-2
            flex flex-col gap-8 justify-center items-center"
          >
            <div className="flex flex-col justify-center items-center ">
              <Image
                src="/images/footer/footerText1.svg"
                alt="company name"
                width={1000}
                height={180}
                className="justify-self-center"
              />
              <Image
                src="/images/footer/footerText2.svg"
                alt="company name"
                width={250}
                height={45}
                className="w-32 md:w-60 -translate-y-2  "
              />
            </div>
            {/* <Image
              src="/images/footer/copyright.svg"
              alt="copyright"
              width={180}
              height={20}
              className="justify-self-center pb-5"
            /> */}
            <p className="font-amazingSlab w-full text-center text-[8px] lg:text-[12px] "><span className="font-rockwellNova ">© 2026</span> <span className="text-primary_text font-bold">Heireach Media</span>. All Rights Reserved. Crafted with Creativity & Passion.</p>
          </motion.div>
        </AnimatePresence>
        {/* <div className="flex-grow w-16">
          <motion.div
            className="absolute bottom-0 right-0 w-[150px] h-[200px]"
            initial={{ x: 100, opacity: 0 }}
            animate={
              isVisible
                ? {
                    x: 0,
                    opacity: 1,
                    transition: {
                      duration: 1,
                      ease: "easeInOut",
                    },
                  }
                : { x: 100, opacity: 0 }
            }
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <Image
              src="/images/footer/footerRectangle2.svg"
              alt="rectangle2"
              layout="fill"
            />
          </motion.div>
        </div> */}
      </div>
    </div>
  );
}
