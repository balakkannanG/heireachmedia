type ServiceSchemaProps = {
  name: string;
  serviceType: string;
  description: string;
  url: string;
};

export default function ServiceSchema({
  name,
  serviceType,
  description,
  url,
}: ServiceSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url,
    provider: {
      "@type": "Organization",
      name: "Heireach Media",
      url: "https://www.heireachmedia.com/",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
