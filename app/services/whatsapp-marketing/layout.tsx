import ServiceSchema from "@/lib/seo/ServiceSchema";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "WhatsApp Marketing Services",
  description:
    "Reach customers with WhatsApp marketing, broadcast messaging, and campaign automation from Heireach Media.",
  path: "/services/whatsapp-marketing",
});

export default function WhatsAppMarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ServiceSchema
        name="WhatsApp Marketing & Bulk Messaging"
        serviceType="WhatsApp Marketing & Bulk Messaging"
        description="Heireach Media offers WhatsApp marketing and bulk messaging services, including campaign automation and customer engagement solutions."
        url="https://www.heireachmedia.com/services/whatsapp-marketing"
      />
      {children}
    </>
  );
}
