import servicesData from "@/features/Json/ServicesData.json";
import ServiceCardsScrollReveal from "@/lib/ui/animation/service-cards-scroll-reveal";
import ServiceSchema from "@/lib/seo/ServiceSchema";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Video Production & Content Creation in Bangalore",
  description:
    "Create engaging brand videos and digital content with Heireach Media's video production services in Bangalore.",
  path: "/services/production",
});

export default function DigitalServices() {
  const service = servicesData.services.find(
    (value) => value.header === "Production",
  );
  if (!service) return <div>No data found</div>;
  return (
    <>
      <ServiceSchema
        name="Production"
        serviceType="Production"
        description="Heireach Media provides AI-powered video production services, creating engaging, high-quality videos that enhance brand visibility, capture audience attention, and strengthen digital marketing performance."
        url="https://www.heireachmedia.com/services/production"
      />
      <div className="p-4 md:p-8 max-w-screen-xl mx-auto">
        <ServiceCardsScrollReveal
          sectionName={service.header}
          cards={service.cardData}
        />
      </div>
    </>
  );
}
