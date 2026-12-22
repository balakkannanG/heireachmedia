import Description from "./components/description";
import WhyChooseUs from "./components/why-choosen-us";
import Brands from "./components/brands";
import ServiceSchema from "@/lib/seo/ServiceSchema";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "About Heireach Media",
  description:
    "Meet Heireach Media, a Bangalore digital marketing agency helping brands grow through strategy, creative marketing, and web solutions.",
  path: "/about-us",
});

export default function AboutUs() {
  return (
    <>
      <ServiceSchema
        name="About Us"
        serviceType="About Us"
        description="Heireach Media provides digital marketing services, including SEO, social media marketing, PPC advertising, content creation, and web development to help businesses enhance their online presence and achieve sustainable growth."
        url="https://www.heireachmedia.com/about-us"
      />
      <section className="bg-[#a0a0a0]">
        <Description />
        <WhyChooseUs />
        <Brands />
      </section>
    </>
  );
}
