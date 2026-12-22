import DigitalServices from "./digital/page";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "SEO & Digital Marketing Services in Bangalore",
  description:
    "Explore SEO, PPC, and social media marketing services from Heireach Media to improve your online visibility and generate qualified leads.",
  path: "/services/digital",
});

export default function Services() {
  return (
    <div>
      <DigitalServices />
    </div>
  );
}
