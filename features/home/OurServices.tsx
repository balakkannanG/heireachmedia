"use client";

import CustomSection from "@/lib/ui/customSection";
import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatePresence } from "motion/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Header from "@/lib/ui/heading";
import useWindowSize from "@/lib/function/useWindowSize";
import { object } from "motion/react-m";

const servicesOriginalWidth = 60;
const addWidth = 30;
const servicesChangeWidth = 30;

const serviceDetails = [
  {
    id: 1,
    title: "Digital Marketing",
    images: [
      {
        src: "/images/services/Digital%20Marketing/Cardimagepng/bwcup.png",
        hoverSrc:
       "/images/services/Digital%20Marketing/Cardimagepng/cup.png",
      },
      {
        src: "/images/services/Digital%20Marketing/Cardimagepng/bwnotes.png",
        hoverSrc:
        "/images/services/Digital%20Marketing/Cardimagepng/notes.png"
      },
      {
        src:    "/images/services/Digital%20Marketing/Cardimagepng/bwracket.png",
        hoverSrc:
           "/images/services/Digital%20Marketing/Cardimagepng/rackt.png",
      },
    ],
  },
  {
    id: 2,
    title: "Web & App Development",
    images: [
        {
        src: "/images/services/Web&App Development/web_card/bwwebcol1.png",
        hoverSrc: "/images/services/Web&App Development/web_card/webcol1.png",
      },
     
      {
        src: "/images/services/Web&App Development/web_card/bwwebcol2.png",
        hoverSrc: "/images/services/Web&App Development/web_card/webcol2.png",
      },
         {
        src: "/images/services/Web&App Development/web_card/bwwebcol3.png",
        hoverSrc: "/images/services/Web&App Development/web_card/webcol3.png",
      },
  
    ],
  },
  {
    id: 3,
    title: "Market Place & Marketing",
    images: [
      {
        src: "/images/services/MarketPlace & Marketing/marketing_card/bwmarketingcol3.png",
        hoverSrc:
          "/images/services/MarketPlace & Marketing/marketing_card/marketingcol3.png",
      },
      {
        src: "/images/services/MarketPlace & Marketing/marketing_card/bwmarketingcol2.png",
        hoverSrc:
          "/images/services/MarketPlace & Marketing/marketing_card/marketingcol2.png",
      },
      {
        src: "/images/services/MarketPlace & Marketing/marketing_card/bwmarketingcol1.png",
        hoverSrc:
          "/images/services/MarketPlace & Marketing/marketing_card/marketingcol1.png",
      },
    ],
  },
   {
    id: 4,
    title: "Production",
    images: [
      {
        src: "/images/services/Production/prod_card/bwprodcol3.png",
        hoverSrc: "/images/services/Production/prod_card/prodcol3.png",
      },
      {
        src: "/images/services/Production/prod_card/bwprodcol2.png",
        hoverSrc: "/images/services/Production/prod_card/prodcol2.png",
      },
      {
        src: "/images/services/Production/prod_card/bwprodcol1.png",
        hoverSrc: "/images/services/Production/prod_card/prodcol1.png",
      },
    ],
  },
  {
    id: 5,
    title: "E-Commerce & Marketing",
    images: [
        {
        src: "/images/services/E-Commerce & Marketing/e_com_card/bwe_com3.png",
        hoverSrc:
          "/images/services/E-Commerce & Marketing/e_com_card/e_com3.png",
      },
        {
        src: "/images/services/E-Commerce & Marketing/e_com_card/bwe_com2.png",
        hoverSrc:
          "/images/services/E-Commerce & Marketing/e_com_card/e_com2.png",
      },
      {
        src: "/images/services/E-Commerce & Marketing/e_com_card/bwe_com1.png",
        hoverSrc:
          "/images/services/E-Commerce & Marketing/e_com_card/e_com1.png",
      },
    
    
    ],
  },
 
  {
    id: 6,
    title: "Print Media & Public Relation (PR)",
    images: [
      {
        src: "/images/services/Print Media & Public Relations (PR)/media_card/bwmediacol3.png",
        hoverSrc:
          "/images/services/Print Media & Public Relations (PR)/media_card/mediacol3.png",
      },
      {
        src: "/images/services/Print Media & Public Relations (PR)/media_card/bwmediacol2.png",
        hoverSrc:
          "/images/services/Print Media & Public Relations (PR)/media_card/mediacol2.png",
      },
      {
        src: "/images/services/Print Media & Public Relations (PR)/media_card/bwmediacol1.png",
        hoverSrc:
          "/images/services/Print Media & Public Relations (PR)/media_card/mediacol1.png",
      },
    ],
  },
];
const extendsImage = {
  rest: {
    boxShadow: "none",
    filter: "grayscale(100%)",
  },
  hover: {
    boxShadow: "-4px 4px 4px 0px #00000040",
    filter: "grayscale(0%)",
  },
};
export default function OurServices() {
  const [contentExtend, setExtend] = useState("rest");
  const [hoverStart, setHoverStart] = useState(false);
  const router = useRouter();
  const { width } = useWindowSize();
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);
  const isMobile = width <= 768;
  const handleHoverEnd = () => {
    setExtend("rest");
    if (!isMobile) {
      setHoveredImage(null);
    }
  };
  const handleHoverStart = (id: number) => {
    setExtend("hover");
    setHoveredImage(id);
  };

  const getWidth = (index: number, add: number) => {
    return servicesOriginalWidth - index * servicesChangeWidth + add * addWidth;
  };

  const handleNavigation = (title: string) => {
    localStorage.setItem("selectedService", title);
    if (title.includes("Digital")) {
      router.push("/services/digital");
    } else if (title.includes("Web & App")) {
      router.push("/services/webapp");
    } else if (title.includes("Market Place")) {
      router.push("/services/marketplace");
    } else if (title.includes("E-Commerce")) {
      router.push("/services/e-commerce");
    } else if (title.includes("Production")) {
      router.push("/services/production");
    } else if (title.includes("Print Media")) {
      router.push("/services/media");
    }
  };

  return (
    <CustomSection sectionId="our-services">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.1 }}>
        <div className="flex flex-col justify-center items-center pb-8 pt-2 ">
          <div className="pb-32 flex w-full">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.35, ease: "anticipate" }}
              className="text-center font-amazingSlab whitespace-pre-wrap 
            w-full text-lg capitalize font-bold text-[#0066FF] h-[29px]  size-14 "
            >
              <Header name="Our services" type="h2" className="text-center text-4xl md:text-6xl lg:text-4xl" />
            </motion.div>
          </div>
          <div className="pb-6 grid grid-flow-row sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12 lg:px-10 xs:w-full xs:px-3 md:w-full md:px-3 lg:w-full">
            <AnimatePresence mode="wait" >
              {serviceDetails.map((service) => (
                <motion.div
                  key={service.id}
                  onClick={() => handleNavigation(service.title)}
                  id="image-scroll"
                  className="flex border-2 border-[#0066FF] rounded-[15px] bg-[#000000] sm:min-w-[450px] md:min-w-[300px] lg:min-w-[400px]  h-[179px] group hover:shadow-[2px_2px_6px_0px_#0066FF] "
                  onHoverStart={() => handleHoverStart(service.id)}
                  onHoverEnd={handleHoverEnd}
                >
                  <div className="pl-2 md:pl-10 flex justify-center items-center w-full ">
                    <p
                  
                      className="break-words text-white text-lg font-amazingSlab
                   font-semibold group-hover:text-[#0066FF] group-hover:delay-[0.6s] duration-700 ease-in-out  w-full text-center "
                   
                    >
                      {service.id === 6
                        ? service.title.split("&").map((part, index) => (
                          <span key={index}>
                            {part} {index === 0 && "&"}
                            {index === 0 && <br />}{" "}
                          </span>
                        ))
                        : service.title}{" "}
                    </p>
                  </div>
                  <motion.div
                    className="w-full h-[175px] relative overflow-hidden"
                  >
                    {service.images.map((image, index) => (
                      <motion.div
                        key={index}
                        className="absolute right-0 top-0 h-[175px] origin-right"
                        animate={{
                          width:
                            hoveredImage === service.id
                              ? getWidth(index, 1) * 1.6 // expanded on hover
                              : getWidth(index, 1),      // normal size
                        }}
                        // Only animate on hover-in; make hover-out instant (no zoom-out animation)
                        transition={hoveredImage === service.id ? { duration: 0.35, ease: "easeIn" } : { duration: 0.35,ease: "easeOut"  }}
                        style={{
                          zIndex: index,
                        }}
                      >
                        <Image
                          src={isMobile ? image.hoverSrc : hoveredImage === service.id ? image.hoverSrc : image.src}
                          alt={`img${index + 1}`}
                          fill
                          sizes="200px"
                          className="object-cover rounded-tr-[15px] rounded-br-[15px] object-[-52px]"
                        />
                      </motion.div>

                    ))}
                  </motion.div>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
{/* //? View all button */}
          <Link
            href="/services"
            className="flex gap-5 justify-center font-amazingSlab text-center whitespace-pre-wrap w-full text-xl capitalize font-bold text-white h-[29px]  size-14  "
          >
            <motion.div
              variants={{
                rest: { opacity: 0 },
                hover: { color: "var(--primary-color)" },
                view: { opacity: 1 },
              }}
              initial={"rest"}
              whileInView={"view"}
              whileHover={"hover"}
              onHoverStart={() => setHoverStart(true)}
              onHoverEnd={() => setHoverStart(false)}
              transition={{ duration: 0.2, ease: "anticipate" }}
              className="flex justify-center items-center gap-2 relative"
            >
              <motion.div
                variants={{
                  rest: { width: 0, translateY: 0, borderWidth: "0 0 1px 0" },
                  hover: {
                    width: 100,
                    translateY: 2,
                    borderWidth: "0 0 2px 0",
                  },
                }}
                animate={hoverStart ? "hover" : "rest"}
                // whileHover={"hover"}
                transition={{ duration: 0.5 }}
                className="absolute w-full !border-[#0066ee] h-full top-0 left-0"
              />
              View all
              <Image
                src="/images/aboutCompany/arrow.svg"
                alt="arrow"
                width={12}
                height={12}
                objectFit="contain"
                className="fill-[#0066ee]"
              />
            </motion.div>
          </Link>

        </div>
      </motion.div>
    </CustomSection>
  );
}
