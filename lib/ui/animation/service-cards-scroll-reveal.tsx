import PinnedServiceReveal from "@/lib/ui/animation/pinned-service-reveal";
import ServiceContainerRow from "@/lib/ui/animation/services-container-row";

interface ServiceCard {
  title: string;
  description: string;
  longDescription: string;
  image: string;
}

export default function ServiceCardsScrollReveal({
  sectionName,
  cards,
}: {
  sectionName: string;
  cards: ServiceCard[];
}) {
  return (
    <PinnedServiceReveal sectionName={sectionName}>
      <div className="relative h-full w-full font-amazingSlab  ">
        <h2
          data-service-heading
          aria-label={sectionName}
          className="absolute left-0 right-0 top-[40%] z-10 px-5 text-center text-[clamp(0.675rem,7.5vw,2.25rem)] leading-[1.05] font-extrabold uppercase text-primary_text lg:text-[clamp(1.25rem,5vw,3.25rem)] lg:whitespace-nowrap lg:text-shadow-white text-shadow-white-mobile"
        >
          {sectionName
            .trim()
            .split(/\s+/)
            .map((word, wordIndex) => (
            <span
              key={`${word}-${wordIndex}`}
              className="mr-[0.2em] inline-block whitespace-nowrap"
            >
              {Array.from(word).map((character, characterIndex) => (
                <span
                  key={characterIndex}
                  data-service-heading-char
                  aria-hidden="true"
                  className="inline-block"
                >
                  {character}
                </span>
              ))}
            </span>
            ))}
        </h2>
        <div className="absolute left-0 right-0 top-[calc(60%-40px)] mx-auto max-w-[800px] -translate-y-1/2 px-1 sm:px-4">
          <ServiceContainerRow serviceContent={cards} stacked />
        </div>
      </div>
    </PinnedServiceReveal>
  );
}
