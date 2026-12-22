import React from "react";
import ConnectContainer from "@/lib/ui/form/ConnectContainer";
import ServiceSchema from "@/lib/seo/ServiceSchema";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Contact Heireach Media",
  description:
    "Contact Heireach Media in Bangalore to discuss digital marketing, web development, branding, and growth strategies for your business.",
  path: "/lets-connect",
});

export default function LetsConnect() {
  return (
    <>
      <ServiceSchema
        name="Lets Connect"
        serviceType="Lets Connect"
        description="Connect with Heireach Media for data-driven digital marketing strategies tailored to your business goals, helping improve brand visibility, increase audience engagement, generate leads, and drive business growth."
        url="https://www.heireachmedia.com/lets-connect"
      />
      <ConnectContainer />
    </>
  );
}
