import servicesData from "@/features/Json/ServicesData.json";
import ServiceCardsScrollReveal from "@/lib/ui/animation/service-cards-scroll-reveal";
import ServiceSchema from "@/lib/seo/ServiceSchema";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Marketplace Marketing Services in Bangalore",
  description:
    "Improve marketplace performance with market research, competitor analysis, conversion optimization, and business consulting from Heireach Media.",
  path: "/services/marketplace",
});

export default function DigitalServices() {
  const service = servicesData.services.find(
    (value) => value.header === "Market Place & Marketing",
  );
  if (!service) return <div>No data found</div>;
  return (
    <>
      <ServiceSchema
        name="Market Place & Marketing"
        serviceType="Market Place & Marketing"
        description="Heireach Media offers market research, competitor analysis, conversion rate optimization, and business consulting services to help businesses identify growth opportunities, improve performance, and develop effective growth strategies."
        url="https://www.heireachmedia.com/services/marketplace"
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
