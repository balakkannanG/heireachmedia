import ServiceSchema from "@/lib/seo/ServiceSchema";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Careers at Heireach Media",
  description:
    "Explore career and internship opportunities at Heireach Media. Join our creative digital marketing team in Bangalore.",
  path: "/careers",
});

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ServiceSchema
        name="Careers"
        serviceType="Careers"
        description="Explore career opportunities at Heireach Media and join a team focused on creativity, innovation, and professional growth. Discover opportunities to develop your skills and build a rewarding career."
        url="https://www.heireachmedia.com/careers"
      />
      {children}
    </>
  );
}
