import Image from "next/image";

import { SlideCanvas } from "@/components/profile/SlideCanvas";
import type { OverviewDimension } from "@/lib/types";

export function OverviewSlide({ data }: { data: OverviewDimension }) {
  return (
    <SlideCanvas variant="cover" className="border-none shadow-2xl">
      <div className="relative h-full w-full">
        <Image
          src="/assets/image1.png"
          alt=""
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
        />
        <div className="absolute inset-0 bg-[#8f1424]/35" />
        <Image
          src="/assets/image2.png"
          alt="Mindray"
          width={220}
          height={48}
          className="absolute right-8 top-6 z-10 h-10 w-auto brightness-0 invert"
        />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-8 text-center text-white">
          <h1 className="text-4xl font-bold tracking-wide md:text-5xl">
            {data.title}
          </h1>
          <p className="mt-4 text-lg md:text-xl">{data.subtitle}</p>
        </div>
        <div className="absolute bottom-10 left-10 z-10 text-white">
          <p className="text-lg">客户经理：{data.accountManager}</p>
          <p className="mt-2 text-lg">日期：{data.date}</p>
        </div>
      </div>
    </SlideCanvas>
  );
}