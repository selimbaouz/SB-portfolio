"use client";

import { cn } from "@/lib/utils";

type VideoLoaderProps = {
  done: boolean;
};

const VideoLoader = ({ done }: VideoLoaderProps) => {
  return (
    <div
      className={cn(
        "fixed inset-0 z-[200] bg-[#0a0a10]",
        "transition-opacity duration-700 ease-out",
        done ? "pointer-events-none opacity-0" : "opacity-100"
      )}
      aria-hidden={done}
    />
  );
};

export default VideoLoader;
