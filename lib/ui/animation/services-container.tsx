"use client";
import { motion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface ServiceJsonCard {
  title: string;
  description: string;
  longDescription: string;
  image: string;
}

export default function ServiceContainer({
  serviceContent,
}: {
  serviceContent: ServiceJsonCard[];
}) {
  return (
    <div className="flex w-full flex-col gap-5">
      {serviceContent.map((card, index) => (
        <motion.article
          key={card.title}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: index * 0.1 }}
          whileTap={{ scale: 0.98 }}
          className="w-full overflow-hidden rounded-[22px] bg-white shadow-[0_16px_40px_rgba(0,0,0,0.12)]"
        >
          <div className="relative h-[220px] overflow-hidden bg-[#111827]">
            <Image
              src={card.image}
              alt={card.title}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
          </div>

          <div className="relative min-h-[190px] px-5 py-6 pr-20">
            <h3 className="mb-3 text-xl font-bold uppercase leading-tight text-[#111827]">
              {card.title}
            </h3>
            <p
              className="text-sm leading-6 text-[#6B7280]"
              dangerouslySetInnerHTML={{ __html: card.description }}
            />
            <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#0066FF] via-[#7A35E9] to-[#E21AA2] text-white shadow-lg">
              <ArrowUpRight size={22} strokeWidth={2} />
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
