"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/lib/ui/heading";
import { useGsapButtonAnimation } from "@/lib/hooks/useGsapButtonAnimation";
import { AnimatedCounter } from "@/lib/ui/AnimatedCounter";
import MarqueeLogos from "./MarqueeLogos";
import Image from "next/image";
import CustomSection from "@/lib/ui/customSection";
import PricingPlans from "./PricingPlans";

export default function WhatsAppMarketingPage() {
  const heroButtonRef = useGsapButtonAnimation();
  const ctaButtonRef1 = useGsapButtonAnimation();
  const ctaButtonRef2 = useGsapButtonAnimation();

  const features = [
    {
      id: 1,
      title: "Bulk Messaging",
      description: "Send high-volume WhatsApp broadcasts instantly with personalized messages that maximize reach and engagement.",
      icon: "/images/whatsapppage/powerfulfeatures/bulk messeging.svg",
    },
    {
      id: 2,
      title: "Automation",
      description: "Automate WhatsApp campaigns including follow-ups, reminders, and customer interactions to boost conversions effortlessly.",
      icon: "/images/whatsapppage/powerfulfeatures/automation.svg",
    },
    {
      id: 3,
      title: "Analytics Dashboard",
      description: "Track delivery reports, read rates, clicks, and campaign performance in real time for better decision-making.",
      icon: "/images/whatsapppage/powerfulfeatures/bulk messeging.svg",
    },
    {
      id: 4,
      title: "Media Support",
      description: "Send images, videos, documents, catalogues, and CTA messages to make broadcasts more engaging and effective.",
      icon: "/images/whatsapppage/powerfulfeatures/media support.svg",
    },
    {
      id: 5,
      title: "Customer Segmentation",
      description: "Target the right audience with behavior-based and interest-based segmentation for higher response rates.",
      icon: "/images/whatsapppage/powerfulfeatures/customer segmentation.svg",
    },
    {
      id: 6,
      title: "24/7 Support",
      description: "Get continuous support to ensure smooth campaign execution and improved WhatsApp marketing performance.",
      icon: "/images/whatsapppage/powerfulfeatures/27-7 support.svg",
    },
  ];

  const benefits = [
    {
      title: "Open Rate",
      description: "WhatsApp messages are opened more than emails and SMS",
      start: "98%",
    },
    {
      title: "Real-Time Engagement",
      description: "Reply to customers quickly with Automated conversations.",
      start: "70%",
    },
    {
      title: "Lower Marketing Cost",
      description: "Save marketing costs with direct customer communication.",
      start: "60%",
    },
    {
      title: "Higher Conversion",
      description: "Drive more leads, sales, and repeat customers through targeted WhatsApp  campaigns.",
      start: "3x",
    },
  ];

  return (
    <div className="w-[100%] overflow-x-clip">
      <main className="bg-[#0a0a0a] min-h-screen ">
      {/* Hero Section */}
      <CustomSection sectionId="whatsapp-marketing-hero" className="isolate ">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0066ee]/10 via-transparent to-[#0066ee]/10 opacity-50"></div>

     
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 py-20 text-center"
          >
            <div className="mb-8 inline-block">
              <span className="inline-block px-4 py-2 rounded-full bg-[#0066ee]/20 border border-[#0066ee]/50 text-[#ffffff] font-amazingSlab text-sm">
                WhatsApp Business Solution
              </span>
            </div>

            <h1 className="px-4 font-amazingSlab text-[clamp(2rem,7vw,3.75rem)] font-bold text-white mb-6 leading-tight">
              WhatsApp Marketing &{" "}
              <span className="bg-gradient-to-r from-[#0066ee] to-[#00d4ff] bg-clip-text text-transparent">
                Bulk Messaging
              </span>
            </h1>

            <p className="text-lg text-gray-400 max-w-5xl mx-auto mb-12 font-amazingSlab ">
             Boost customer engagement with AI-powered WhatsApp marketing, bulk messaging, and automated conversations designed to increase reach, responses, & conversions.
Connect with your audience through personalized broadcasts, smart automation, real-time support, and seamless customer communication — all from one powerful platform powered by Official WhatsApp APIs.

            </p>

            <div className="flex flex-col md:flex-row gap-6 justify-center items-center flex-wrap">
              <div ref={heroButtonRef} className="relative inline-block">
                {/* Animated Border Layer */}
                <div
                  className="animated-border-layer absolute inset-0 border-2 border-[#0066ff] rounded-lg pointer-events-none"
                />

                {/* Main Button */}
                <Link
                  href="https://wa.heireachmedia.com/"
                  className="main-button-link relative z-10  items-center gap-2 bg-[#0066ff] hover:bg-[#0052cc] text-white font-bold py-4 px-8 rounded-lg transition-colors duration-300 text-lg block"
                >
                  Get Started Now
                  {/* <span className="text-xl">→</span> */}
                </Link>
              </div>
            </div>
          </motion.div>
       
      </section>
      </CustomSection>


        <MarqueeLogos />

      {/* Benefits Section */}
      <CustomSection sectionId="whatsapp-marketing-benefits" className="isolate ">
      <section className="py-20 border-t border-gray-800 ">

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <Header name="Why WhatsApp Broadcasting?" type="h2" className="text-center text-4xl mb-8" />
            <Header name="WhatsApp Broadcasting is the Smartest Way to Reach, Engage & Convert Customers Instantly!
" type="h2" className="text-center text-white text-xl mb-5" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8  lg:px-28 px-10">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group p-8 rounded-xl border border-gray-800 bg-gradient-to-br from-gray-900/50 to-black hover:border-[#0066ee] transition-all duration-300 hover:shadow-[0_0_30px_#0066ee/20]"
                >
                  <p className="text-4xl font-rockwellNova font-bold text-[#0066ee] mb-4 whitespace-nowrap">
                    <AnimatedCounter value={benefit.start} duration={2000} />
                  </p>
                  <h3 className="text-xl font-amazingSlab font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-gray-400 ">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
      
      </section>
      </CustomSection>
{/* 
      <CustomSection sectionId="whatsapp-marketing-pricing" className="isolate ">
        <PricingPlans />
      </CustomSection> */}

      {/* Why Work With Us Section */}
      <CustomSection sectionId="whatsapp-marketing-why-us" className="isolate">
      <section className="py-20 border-t border-gray-800">
        
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <Header name="Why Work With Heireach Media?" type="h2" className="text-center text-4xl mb-6" />

            <p className="text-center text-gray-300 max-w-4xl mx-auto mb-16 text-lg font-amazingSlab">
             Turn customer conversations into real business growth with powerful WhatsApp broadcasting that helps you reach the right audience instantly, engage them with personalized communication, and convert interest into loyal customers — all through fast, meaningful, and high-response conversations.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center  px-2">
              {/* Left Features */}
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="p-6 rounded-lg border border-gray-700 bg-gradient-to-br from-gray-900/30 to-black hover:border-[#0066ee] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl mt-1">
                      <Image
                        src="/images/whatsapppage/whywork/Real-time Results with Delivery Reports.svg"
                        alt="Delivery report analytics"
                        width={32}
                        height={32}
                        className="w-8 h-8"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-amazingSlab font-bold text-white mb-2">
                        Real-time Results with Delivery Reports
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Track delivery, opens, and engagement metrics for every campaign sent.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="p-6 rounded-lg border border-gray-700 bg-gradient-to-br from-gray-900/30 to-black hover:border-[#0066ee] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl mt-1">   <Image
                        src="/images/whatsapppage/whywork/Affordable and Transparent Pricing.svg"
                        alt="Delivery report analytics"
                        width={32}
                        height={32}
                        className="w-8 h-8"
                      /></div>
                    <div>
                      <h3 className="text-lg font-amazingSlab font-bold text-white mb-2">
                        Affordable and Transparent Pricing
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Flexible packages that fit your business size and messaging needs.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="p-6 rounded-lg border border-gray-700 bg-gradient-to-br from-gray-900/30 to-black hover:border-[#0066ee] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl mt-1">   <Image
                        src="/images/whatsapppage/whywork/Simple Contact List Management.svg"
                        alt="Delivery report analytics"
                        width={32}
                        height={32}
                        className="w-8 h-8"
                      /></div>
                    <div>
                      <h3 className="text-lg font-amazingSlab font-bold text-white mb-2">
                        Simple Contact List Management
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Upload, merge, and manage contacts easily for targeted campaigns.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Center Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="flex justify-center items-center"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0066ee] to-[#00d4ff] rounded-3xl blur-2xl opacity-20"></div>
                  <div className="relative bg-gradient-to-br from-gray-900 to-black border-2 border-[#0066ee]/30 rounded-3xl p-6 max-w-xs">
                    <div className="bg-gradient-to-br from-[#0066ee]/20 to-transparent rounded-2xl p-8 text-center">
                      <div className="mb-4 flex justify-center">
                        <svg
                          id="whatsapp-feature-logo"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 1080 1080"
                          className="h-36 w-36"
                          role="img"
                          aria-label="Heireach Media WhatsApp logo"
                        >
  <g>
    <path fill="#fff" d="M226,284.54v209.81h82.28v55.54c0,18.08-6.02,34.78-16.15,48.22-8.81,11.68-20.74,20.88-34.53,26.37-9.15,3.63-19.11,5.63-29.54,5.63h-2.06v158.39h2.06c64.04,0,121.4-29.13,159.54-74.83.01,0,.01-.01.01-.01,30.08-36.05,48.2-82.4,48.2-132.92v-296.2h-209.81ZM431.69,580.74c0,57.02-23.55,108.64-61.44,145.64h0c-36.27,35.43-85.68,57.45-140.14,57.99v-150.17c9.65-.23,18.9-2.09,27.49-5.32,17.67-6.63,32.55-19.03,42.32-34.9,7.91-12.83,12.47-27.94,12.47-44.09v-59.65h-82.28v-201.58h201.59v292.08Z"/>
    <path fill="#fff" d="M749.49,762.57v21.81h-59.35l-1.38,4.12h64.85v-22.98c-1.42-.95-2.79-1.94-4.12-2.95ZM749.49,640.58v97.13c1.27,1.38,2.65,2.76,4.12,4.08v-101.76c-1.38.15-2.76.33-4.12.55ZM751.55,284.54c-42.34,0-81.77,12.74-114.65,34.58-56.07,37.24-93.1,100.97-93.1,173.17v296.21h123.87l1.05-3.13c-.19-.33-.39-.66-.58-.99h-120.23v-292.09c0-63.27,29.01-119.9,74.42-157.27,34.68-28.56,78.94-45.87,127.16-46.35v150.17c-12.09.29-23.56,3.14-33.89,8.03h-.01c-28.57,13.52-48.37,42.63-48.37,76.28v59.65h82.27v37.57c1.36-.18,2.74-.33,4.12-.45v-41.23h-82.28v-55.54c0-29.29,15.78-54.96,39.28-68.95h.01c11.99-7.17,25.99-11.27,40.93-11.27h2.06v-158.39h-2.06Z"/>
    <g>
      <path fill="#fff" d="M698.81,496.67v57.59h82.28v66.55c-5.64-.9-11.42-1.36-17.31-1.36-3.42,0-6.81.16-10.17.47-1.38.12-2.76.27-4.12.45-23.99,3.09-46.18,13.97-63.6,31.39-20.83,20.83-32.3,48.5-32.3,77.91,0,10.37,1.43,20.54,4.21,30.29h-82.4v-294.15c0-49.68,17.61-95.24,46.93-130.79,4.58-5.55,9.45-10.86,14.57-15.9,37.13-36.49,88.03-59,144.19-59v154.27c-9.64,0-18.89,1.66-27.48,4.7-1.39.49-2.76,1.02-4.12,1.59-10.01,4.17-19.03,10.26-26.58,17.81-2.62,2.62-5.07,5.42-7.31,8.38h-.01c-1.79,2.34-3.45,4.79-4.97,7.32h-.01c-7.49,12.41-11.8,26.94-11.8,42.48Z"/>
      <path fill="#fff" d="M781.08,641.12v113.11c-1.59,1.49-4.05,1.65-6.13.78-2.92-1.21-11.08-4.08-21.15-13.04-.07-.06-.14-.12-.2-.18-1.47-1.32-2.85-2.7-4.12-4.08-5.43-5.88-9.08-11.85-10.32-13.93-1.53-2.65-.15-4.19,1.06-5.62,1.33-1.64,2.6-2.82,3.93-4.35,1.33-1.53,2.07-2.33,2.92-4.14.9-1.75.26-3.55-.38-4.88-.64-1.33-5.94-14.28-8.11-19.52-1.75-4.19-3.08-4.34-5.73-4.46-.91-.04-1.91-.1-3.02-.1-3.45,0-7.05,1.02-9.23,3.24-2.65,2.71-9.22,9.01-9.22,21.95s9.44,25.47,10.71,27.22c.94,1.23,9.7,14.98,24.08,26.84h-67.36c-3.39-9.47-5.23-19.67-5.23-30.29,0-24.88,10.11-47.44,26.44-63.77,13.14-13.14,30.3-22.26,49.46-25.32,1.36-.22,2.74-.4,4.12-.55,3.34-.39,6.73-.58,10.17-.58h.05c5.9,0,11.67.57,17.26,1.67Z"/>
    </g>
    <path fill="#fff" d="M463.29,260.12v294.14c0,113.6-92.09,205.7-205.7,205.7h0v-154.27h0c45.44,0,82.28-36.84,82.28-82.28v-57.59h-82.28v-205.7h205.7Z"/>
  </g>
  <rect fill="#fff" x="698.72" y="675.79" width="125.62" height="110.3" rx="26.04" ry="26.04"/>
  <g>
    <path fill="#4caf50" d="M781.08,641.12c-5.59-1.1-11.36-1.67-17.26-1.67h-.05c-3.44,0-6.83.19-10.17.58-1.38.15-2.76.33-4.12.55-19.16,3.06-36.32,12.18-49.46,25.32-16.33,16.33-26.44,38.89-26.44,63.77,0,10.62,1.84,20.82,5.23,30.29,2.9,8.13,6.95,15.72,11.94,22.58l-.62,1.84-1.38,4.12-9.24,27.56,34.67-11.09c14.27,9.45,31.29,14.91,49.64,14.91,49.74,0,90.18-40.47,90.18-90.21,0-43.84-31.41-80.48-72.92-88.55ZM816.31,766.84c-2.18,6.15-10.82,11.25-17.71,12.74-4.71,1-10.87,1.8-31.6-6.79-4.79-1.98-9.27-4.49-13.4-7.27-1.42-.95-2.79-1.94-4.12-2.95-1.14-.85-2.24-1.73-3.31-2.61-14.38-11.86-23.14-25.61-24.08-26.84-1.27-1.75-10.71-14.27-10.71-27.22s6.57-19.24,9.22-21.95c2.18-2.22,5.78-3.24,9.23-3.24,1.11,0,2.11.06,3.02.1,2.65.12,3.98.27,5.73,4.46,2.17,5.24,7.47,18.19,8.11,19.52.64,1.33,1.28,3.13.38,4.88-.85,1.81-1.59,2.61-2.92,4.14-1.33,1.53-2.6,2.71-3.93,4.35-1.21,1.43-2.59,2.97-1.06,5.62,1.24,2.08,4.89,8.05,10.32,13.93,1.27,1.38,2.65,2.76,4.12,4.08.06.06.13.12.2.18,10.07,8.96,18.23,11.83,21.15,13.04,2.08.87,4.54.71,6.13-.78.08-.06.16-.14.23-.22,2.02-2.18,4.52-5.78,7.05-9.34,1.81-2.54,4.08-2.86,6.48-1.96,2.43.85,15.32,7.22,17.97,8.54,2.65,1.33,4.4,1.96,5.04,3.08.63,1.11.63,6.36-1.54,12.51Z"/>
    <path fill="#4caf50" d="M781.08,641.12c-5.59-1.1-11.36-1.67-17.26-1.67h-.05c-3.44,0-6.83.19-10.17.58-1.38.15-2.76.33-4.12.55-19.16,3.06-36.32,12.18-49.46,25.32-16.33,16.33-26.44,38.89-26.44,63.77,0,10.62,1.84,20.82,5.23,30.29,2.9,8.13,6.95,15.72,11.94,22.58l-.62,1.84-1.38,4.12-9.24,27.56,34.67-11.09c14.27,9.45,31.29,14.91,49.64,14.91,49.74,0,90.18-40.47,90.18-90.21,0-43.84-31.41-80.48-72.92-88.55ZM816.31,766.84c-2.18,6.15-10.82,11.25-17.71,12.74-4.71,1-10.87,1.8-31.6-6.79-4.79-1.98-9.27-4.49-13.4-7.27-1.42-.95-2.79-1.94-4.12-2.95-1.14-.85-2.24-1.73-3.31-2.61-14.38-11.86-23.14-25.61-24.08-26.84-1.27-1.75-10.71-14.27-10.71-27.22s6.57-19.24,9.22-21.95c2.18-2.22,5.78-3.24,9.23-3.24,1.11,0,2.11.06,3.02.1,2.65.12,3.98.27,5.73,4.46,2.17,5.24,7.47,18.19,8.11,19.52.64,1.33,1.28,3.13.38,4.88-.85,1.81-1.59,2.61-2.92,4.14-1.33,1.53-2.6,2.71-3.93,4.35-1.21,1.43-2.59,2.97-1.06,5.62,1.24,2.08,4.89,8.05,10.32,13.93,1.27,1.38,2.65,2.76,4.12,4.08.06.06.13.12.2.18,10.07,8.96,18.23,11.83,21.15,13.04,2.08.87,4.54.71,6.13-.78.08-.06.16-.14.23-.22,2.02-2.18,4.52-5.78,7.05-9.34,1.81-2.54,4.08-2.86,6.48-1.96,2.43.85,15.32,7.22,17.97,8.54,2.65,1.33,4.4,1.96,5.04,3.08.63,1.11.63,6.36-1.54,12.51Z"/>
  </g>
</svg></div>
                      <p className="text-white font-amazingSlab font-bold text-lg mb-2">
                        Powerful WhatsApp Messaging
                      </p>
                      <p className="text-gray-400 text-sm">
                        Connect with millions of users instantly
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Features */}
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="p-6 rounded-lg border border-gray-700 bg-gradient-to-br from-gray-900/30 to-black hover:border-[#0066ee] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl mt-1">   <Image
                        src="/images/whatsapppage/whywork/Laser-Targeted Reach.svg"
                        alt="Delivery report analytics"
                        width={32}
                        height={32}
                        className="w-8 h-8"
                      /></div>
                    <div>
                      <h3 className="text-lg font-amazingSlab font-bold text-white mb-2">
                        Laser-Targeted Reach
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Use smart segmentation to reach the right audience every time.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="p-6 rounded-lg border border-gray-700 bg-gradient-to-br from-gray-900/30 to-black hover:border-[#0066ee] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl mt-1">   <Image
                        src="/images/whatsapppage/whywork/Expert Campaign Guidance.svg"
                        alt="Delivery report analytics"
                        width={32}
                        height={32}
                        className="w-8 h-8"
                      /></div>
                    <div>
                      <h3 className="text-lg font-amazingSlab font-bold text-white mb-2">
                        Expert Campaign Guidance
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Our specialists help you design campaigns that actually convert.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="p-6 rounded-lg border border-gray-700 bg-gradient-to-br from-gray-900/30 to-black hover:border-[#0066ee] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl mt-1">   <Image
                        src="/images/whatsapppage/whywork/Rich Media Messaging.svg"
                        alt="Delivery report analytics"
                        width={32}
                        height={32}
                        className="w-8 h-8"
                      /></div>
                    <div>
                      <h3 className="text-lg font-amazingSlab font-bold text-white mb-2">
                        Rich Media Messaging
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Send images, videos, PDFs, catalogues, and CTA buttons to boost conversions.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
       
      </section>
      </CustomSection>

      {/* Features Section */}
      <CustomSection sectionId="whatsapp-marketing-features" className="isolate">
      <section className="py-20 border-t border-gray-800">
       
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <Header name="Powerful Features" type="h2" className="text-center text-4xl mb-16" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8  lg:px-28 px-10">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group p-8 rounded-xl border-2 border-gray-800 bg-gradient-to-br from-gray-900/30 to-black text-center md:text-left hover:border-[#0066ee] transition-all duration-300 hover:shadow-[0_0_30px_#0066ee/20]"
                >
                  {feature.icon.startsWith("/") ? (
                    <Image
                      src={feature.icon}
                      alt=""
                      width={64}
                      height={64}
                      className="w-16 h-16 mb-4 mx-auto md:mx-0"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="block text-5xl h-16 mb-4 mx-auto md:mx-0"
                    >
                      {feature.icon}
                    </span>
                  )}
                  <h3 className="text-xl font-rockwellNova font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 font-amazingSlab">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        
      </section>
      </CustomSection>

      {/* Use Cases Section */}
      {/* <section className="py-20 border-t border-gray-800">
       
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            <Header name="Use Cases" type="h2" className="text-center text-4xl mb-16" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group p-10 rounded-xl border border-gray-800 bg-gradient-to-br from-[#0066ee]/5 to-transparent hover:border-[#0066ee] transition-all duration-300 hover:shadow-[0_0_30px_#0066ee/20]"
                >
                  <h3 className="text-2xl font-amazingSlab font-bold text-white mb-4">{useCase.title}</h3>
                  <p className="text-gray-400 text-lg">{useCase.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

      </section> */}

      {/* CTA Section */}
      <CustomSection sectionId="whatsapp-marketing-cta" className="isolate">
      <section className="py-20 border-t border-gray-800">
        
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-2xl  p-16 text-center overflow-hidden"
          >
            <div className="absolute inset-0 opacity-5 blur-3xl"></div>

            <div className="relative z-10">
              <h2 className="font-amazingSlab text-4xl font-bold text-primary_text mb-6 ">
                Turn Customer Conversations Into Real Business Growth.

              </h2>
              <p className="text-lg text-gray-300 max-w-4xl mx-auto mb-10 font-amazingSlab">
                Deliver personalized WhatsApp broadcasts, automate customer engagement, and create meaningful conversations that increase response rates and drive higher conversions.

              </p>

              <div className="flex flex-col md:flex-row gap-6 justify-center items-center flex-wrap">
                <div ref={ctaButtonRef1} className="relative inline-block">
                  {/* Animated Border Layer */}
                  <div
                    className="animated-border-layer absolute inset-0 border-2 border-[#0066ff] rounded-lg pointer-events-none"
                  />

                  {/* Main Button */}
                  <Link
                    href="https://wa.heireachmedia.com/"
                    className="main-button-link relative z-10 items-center gap-2 bg-[#0066ff] hover:bg-[#0052cc] text-white font-bold py-4 px-8 rounded-lg transition-colors duration-300 text-lg block"
                  >
                    Get Started Now
                    {/* <span className="text-xl">→</span> */}
                  </Link>
                </div>

                <div ref={ctaButtonRef2} className="relative inline-block">
                  {/* Animated Border Layer */}
                  <div
                    className="animated-border-layer absolute inset-0 border-2 border-white rounded-lg pointer-events-none"
                  />

                  {/* Main Button */}
                  <Link
                    href="/lets-connect"
                    className="main-button-link relative z-10  items-center gap-2 border-2 border-white hover:bg-white hover:text-black text-white font-bold py-4 px-8 rounded-lg transition-colors duration-300 text-lg block"
                  >
                    Talk to Our Team
                    {/* <span className="text-xl">→</span> */}
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
   
      </section>
      </CustomSection>
      </main>
    </div>
  );
}
