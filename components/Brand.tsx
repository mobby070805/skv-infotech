import Image from "next/image";

/** Official SKV Infotech logo. On dark backgrounds it sits on a white pill so the dark lettering stays legible. */
export function Logo({ tone = "dark", priority = false }: { tone?: "dark" | "light"; priority?: boolean }) {
  const img = (
    <Image
      src="/brand/skv-infotech-logo.webp"
      alt="SKV Infotech – Expert in Trade"
      width={460}
      height={144}
      priority={priority}
      sizes="(min-width: 640px) 168px, 132px"
      className="h-auto w-[132px] sm:w-[168px]"
    />
  );
  if (tone === "dark") return img;
  return <span className="inline-flex bg-white px-3 py-2">{img}</span>;
}

/** Brand name rendered as a clean wordmark (used in the brand strip instead of low-res third-party logos). */
export function BrandWord({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`font-heading font-bold tracking-[-0.02em] whitespace-nowrap ${className}`}>{name}</span>;
}
