"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Header from "@/lib/ui/heading";
export default function Description() {
  return (
    <section
      id="about-us-description"
      className="bg-[#0a0a0a] font-amazingSlab pb-20 px-10"
    >
      {/* About HEIREACH MEDIA */}
      <motion.div
        className="mb-12 pt-20 px-20 xs:px-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <h1 className="text-2xl text-white mx-auto  font-amazingSlab font-bold">
          About <span className="text-primary_text">HEIREACH MEDIA</span>
        </h1>
        <h2 className="text-2xl font-bold mx-auto xs:text-xl font-amazingSlab text-primary_text mt-2">
          Highlighting Brands That Matter
        </h2>
        <p className="mt-4 mx-auto font-amazingSlab text-white xs:text-xs xs:text-justify">
          At <span className="font-bold ">Heireach Media</span>, we don’t just
          create designs—we craft experiences that leave a lasting impact. Born
          from a passion for storytelling and innovation, our creative agency is
          dedicated to elevating brands that matter. Whether it’s building a
          compelling visual identity, crafting engaging digital experiences, or
          producing captivating content, we make sure your brand stands out in a
          crowded marketplace.
        </p>
      </motion.div>
      {/* Our Vision & Mission */}
      <motion.div
        className="bg-[#0f0f0f] relative text-white pb-10 px-6 md:px-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 4, ease: "easeOut" }}
      >
        <Header name="Our Vision & Mission" className="p-4 pb-8 text-center text-3xl" />
        <div className="grid relative md:grid-cols-3 gap-8 items-center text-center md:text-left">
          {/* Vision Section */}
          <div className="space-y-4 ">
            <div className="flex items-center justify-center xs:pt-3 md:justify-start space-x-2  pl-[110px]">
              <h2 className="text-3xl font-bold text-primary_text text-center ">Vision</h2>
              <Image
                src="/images/vision-icon.svg"
                alt="Vision Icon"
                width={70}
                height={70}
              />
            </div>
            <h3 className="font-bold text-lg lg:text-lg md:text-sm text-center">
              Shaping the Future of Brands
            </h3>
            <p className="text-gray-300 text-lg lg:text-lg md:text-sm leading-relaxed text-center">
              To be the driving force behind brands that inspire, innovate, and
              influence. We believe in creativity that not only looks good but
              also works effectively, delivering real value to businesses.
            </p>
            <hr className="border-gray-600 w-full mx-auto" />
          </div>

          {/* Center Quote Icon */}
          <div className="flex justify-center items-center">
            <Image
              src="/images/layer-seperator.svg"
              alt="Quote Icon"
              width={140}
              height={140}
            />
          </div>
          <div className="md:hidden lg:hidden xs:block">
            <hr className="border-gray-600 w-full mx-auto" />
          </div>
          {/* Mission Section */}
          <div className="space-y-4 ">
            <div className="flex items-center justify-center md:justify-end space-x-2  pr-[100px]">
              <Image
                src="/images/mission-icon.svg"
                alt="Mission Icon"
                width={70}
                height={70}
              />
              <h2 className="text-3xl font-bold text-primary_text text-center">Mission</h2>
            </div>
            <h3 className="font-bold xs:text-center md:text-sm text-lg lg:text-lg  text-center ">
              Turning Ideas into Iconic Brands
            </h3>
            <p className="text-gray-300  text-lg lg:text-lg md:text-sm leading-relaxed text-center">
              We exist to transform ideas into powerful brand stories. By
              blending strategy, design, and cutting-edge technology, we empower
              businesses to connect with their audience on a deeper level.
            </p>
            <hr className="border-gray-600 w-full mx-auto" />
          </div>
        </div>

        {/* What We Do Best Section */}
        <div className="text-center mt-10 text-lg lg:text-lg md:text-sm">
          <h2 className="text-3xl font-bold text-primary_text">
            What We Do Best?
          </h2>
          <motion.ul
            className="mt-8 grid grid-cols-1 gap-3 text-center text-gray-300 sm:grid-cols-2 md:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.2 },
              },
            }}
          >
            {[
              "Branding & Identity",
              "Social Media & Marketing",
              "UI/UX & Web Design",
              "Creative Content",
              "AI-Powered Solutions",
              "Video Production",
            ].map((service, index) => (
              <motion.li
                key={service}
                variants={{
                  hidden: { opacity: 0, x: index % 2 === 0 ? -30 : 30 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.5 },
                  },
                }}
                whileHover={{
                  boxShadow: "0 0 18px rgba(0, 102, 255, 0.55)",
                  borderColor: "#0066FF",
                }}
                className="flex min-h-16 items-center justify-center gap-2 rounded-xl border border-gray-600 px-3 py-4 text-sm sm:text-base"
              >
                <Image
                  src="/images/brand-bullet.svg"
                  alt=""
                  aria-hidden="true"
                  width={10}
                  height={20}
                  className="h-5 w-2.5 shrink-0"
                />
                {service}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </motion.div>
      {/* What We Do Best */}
    </section>
  );
}
