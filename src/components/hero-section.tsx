import Image from "next/image";
import { assetPath } from "@/lib/constants";

export function HeroSection() {
  return (
    <div className="mb-8 flex flex-col items-center gap-4">
      <Image
        src={assetPath("/logos/spe-logo-blue.png")}
        alt="SPE - Society of Petroleum Engineers"
        width={200}
        height={200}
        className="w-full max-w-[160px] object-contain sm:max-w-[200px]"
        priority
      />
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
          Hydraulic Fracturing Technology Conference
        </h1>
        <p className="mt-1 text-lg font-medium text-zinc-600 dark:text-zinc-400 sm:text-xl">
          2025 Manuscript Reviews
        </p>
      </div>
    </div>
  );
}
