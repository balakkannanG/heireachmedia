import servicesData from "@/features/Json/ServicesData.json";
import ServiceCardsScrollReveal from "@/lib/ui/animation/service-cards-scroll-reveal";
import ServiceSchema from "@/lib/seo/ServiceSchema";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "SEO & Digital Marketing Services in Bangalore",
  description:
    "Explore SEO, PPC, and social media marketing services from Heireach Media to improve your online visibility and generate qualified leads.",
  path: "/services/digital",
});

export default function DigitalServices() {
  const service = servicesData.services.find(
    (value) => value.header === "Digital Marketing",
  );
  if (!service) return <div>No data found</div>;
  return (
    <>
      <ServiceSchema
        name="Digital Marketing"
        serviceType="Digital Marketing "
        description="Heireach Media is an SEO and digital marketing agency in Bangalore offering SEO, PPC advertising, and social media marketing services to improve online visibility, attract potential customers, and generate quality leads."
        url="https://www.heireachmedia.com/services/digital"
      />
      <div className="p-4 md:p-8 max-w-screen-5xl overflow-hidden">
        <ServiceCardsScrollReveal
          sectionName={service.header}
          cards={service.cardData}
        />
      </div>
    </>
  );
}
