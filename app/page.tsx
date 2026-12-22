import type { Metadata } from "next";
import ServiceSchema from "@/lib/seo/ServiceSchema";
import { createPageMetadata } from "@/lib/seo/metadata";
import Home from "./home/page";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Digital Marketing Agency in Bangalore",
    description:
      "Heireach Media helps Bangalore businesses grow with SEO, PPC, social media marketing, web development, and branding services.",
    path: "/",
  }),
  title: { absolute: "Digital Marketing Agency in Bangalore | Heireach Media" },
};

export default function Main() {
  return (
    <>
      <ServiceSchema
        name="Digital Marketing Agency in Bangalore"
        serviceType="Digital Marketing Agency in Bangalore"
        description="Heireach Media is a digital marketing agency in Bangalore offering SEO, PPC advertising, social media marketing, content marketing, web development, and digital growth solutions to help businesses strengthen their online presence."
        url="https://www.heireachmedia.com/"
      />
      <Home />
    </>
  );
}
