"use client";
import { InfiniteSlider } from "@/components/motion-primitives/infinite-slider";
import { ShieldCheck } from "lucide-react";
import Image from "next/image";

interface Partner {
  name: string;
  logoSrc: string;
}

const partners: Partner[] = [
  {
    name: "Square Pharmaceuticals",
    logoSrc: "/logo/sauare-pharma.png",
  },
  {
    name: "Beximco Pharma",
    logoSrc: "/logo/beximco-pharmaceuticals-ltd.png",
  },
  {
    name: "Incepta Pharmaceuticals",
    logoSrc: "/logo/Incepta_Pharmaceuticals.jpg",
  },
  {
    name: "Renata Limited",
    logoSrc: "/logo/renata-limited.png",
  },
  {
    name: "Aci Limited",
    logoSrc: "/logo/aci-group.png",
  },
  {
    name: "Eskayef Pharmaceuticals",
    logoSrc: "/logo/Eskayef-Pharmaceuticals-Ltd.png",
  },
  {
    name: "Orion Pharma",
    logoSrc: "/logo/Orion-Pharma.png",
  },
  {
    name: "Radiant Pharmaceuticals",
    logoSrc: "/logo/radiant-pharmaceuticals.png",
  },
  {
    name: "Drug International",
    logoSrc: "/logo/drug-international.png",
  },
  {
    name: "Genex Pharma",
    logoSrc: "/logo/GenX-Pharma.jpg",
  },
];

export function TrustedBySection() {
  return (
    <section className="py-12 sm:py-16">
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-3 mb-10">
        <span className="inline-flex items-center gap-1.5 bg-brand-50 text-brand-700 rounded-full px-3 py-1 text-[11px] font-bold tracking-wider uppercase">
          <ShieldCheck className="w-3.5 h-3.5" />
          Trusted Partners
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
          Partners & Brands We Work With
        </h2>
        <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
          We collaborate with leading pharmaceutical companies and healthcare
          brands to bring you authentic products.
        </p>
      </div>

      {/* Infinite Slider */}
      <div className="relative">
        {/* Fade edges for a polished look */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-background to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-background to-transparent sm:w-24" />

        <InfiniteSlider
          gap={24}
          speed={60}
          speedOnHover={0}
          direction="horizontal"
          reverse={false}
          className="py-4"
        >
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center px-6 py-4 select-none"
            >
              <Image
                src={partner.logoSrc}
                alt={partner.name}
                width={100}
                height={32}
                className="h-8 w-auto object-contain"
              />
            </div>
          ))}
        </InfiniteSlider>
      </div>
    </section>
  );
}
