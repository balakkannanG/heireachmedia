import servicesData from "@/features/Json/ServicesData.json";
import ServiceCardsScrollReveal from "@/lib/ui/animation/service-cards-scroll-reveal";
import ServiceSchema from "@/lib/seo/ServiceSchema";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Print Media & Public Relations in Bangalore",
  description:
    "Build brand visibility with public relations, press releases, event marketing, live streaming, and branded merchandise services.",
  path: "/services/media",
});

export default function DigitalServices() {
  const service = servicesData.services.find(
    (value) => value.header === "Print Media & Public Relations",
  );
  if (!service) return <div>No data found</div>;
  return (
    <>
      <ServiceSchema
        name="Print Media & Public Relations"
        serviceType="Print Media & Public Relations"
        description="Heireach Media provides print media and public relations services in Bangalore, including press release distribution, event marketing, live streaming, and branded merchandise design to enhance brand visibility and audience engagement."
        url="https://www.heireachmedia.com/services/media"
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
