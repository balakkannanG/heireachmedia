import servicesData from "@/features/Json/ServicesData.json";
import ServiceCardsScrollReveal from "@/lib/ui/animation/service-cards-scroll-reveal";
import ServiceSchema from "@/lib/seo/ServiceSchema";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Performance Marketing in Bangalore",
  description:
    "Drive qualified leads and measurable results with data-driven performance marketing campaigns from Heireach Media in Bangalore.",
  path: "/services/performance-marketing",
});

export default function PerformanceMarketing() {
  const service = servicesData.services.find(
    (value) => value.header === "Digital Marketing",
  );
  if (!service) return <div>No data found</div>;
  return (
    <>
      <ServiceSchema
        name="Performance Marketing"
        serviceType="Performance Marketing"
        description="Heireach Media provides performance marketing services in Bangalore, creating data-driven campaigns to generate qualified leads, improve marketing efficiency, maximize return on investment, and accelerate business growth."
        url="https://www.heireachmedia.com/services/performance-marketing"
      />
      <div className="p-4 md:p-8 max-w-screen-xl mx-auto">
        <ServiceCardsScrollReveal
          sectionName="Performance Marketing"
          cards={service.cardData.slice(4, 6)}
        />
      </div>
    </>
  );
}
