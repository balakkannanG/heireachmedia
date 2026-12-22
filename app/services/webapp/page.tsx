import servicesData from "@/features/Json/ServicesData.json";
import ServiceCardsScrollReveal from "@/lib/ui/animation/service-cards-scroll-reveal";
import OurClientWork from "./OurClientWork";
import ServiceSchema from "@/lib/seo/ServiceSchema";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Website & App Development in Bangalore",
  description:
    "Heireach Media designs and develops responsive websites and mobile apps to improve user experience and support business growth.",
  path: "/services/webapp",
});

export default function DigitalServices() {
  const service = servicesData.services.find(
    (value) => value.header === "Web & App Development",
  );
  if (!service) return <div>No data found</div>;
  return (
    <>
      <ServiceSchema
        name="Web & App Development"
        serviceType="Web & App Development"
        description="Heireach Media provides web design and development services in Bangalore, specializing in responsive websites and mobile app development to enhance user experience, strengthen digital presence, and support business growth."
        url="https://www.heireachmedia.com/services/webapp"
      />
      <div className="p-4 md:p-8 max-w-screen-xl mx-auto">
        <ServiceCardsScrollReveal
          sectionName={service.header}
          cards={service.cardData}
        />
        <OurClientWork />
      </div>
    </>
  );
}
