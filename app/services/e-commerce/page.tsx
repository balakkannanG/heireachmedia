import servicesData from "@/features/Json/ServicesData.json";
import ServiceCardsScrollReveal from "@/lib/ui/animation/service-cards-scroll-reveal";
import ServiceSchema from "@/lib/seo/ServiceSchema";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "E-commerce Website Development in Bangalore",
  description:
    "Build and grow your online store with e-commerce website design, Shopify development, and marketing services from Heireach Media.",
  path: "/services/e-commerce",
});

export default function DigitalServices() {
  const service = servicesData.services.find(
    (value) => value.header === "E-Commerce & Marketing",
  );
  if (!service) return <div>No data found</div>;
  return (
    <>
      <ServiceSchema
        name="E-Commerce & Marketing"
        serviceType="E-Commerce & Marketing"
        description="Heireach Media offers Shopify e-commerce website development and tailored e-commerce solutions in Bangalore, helping businesses build user-friendly online stores, enhance shopping experiences, and drive online growth."
        url="https://www.heireachmedia.com/services/e-commerce"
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
