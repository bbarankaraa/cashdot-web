"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { content, type ClipName, type Lang } from "@/config/content";

export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`phone ${className}`}><div className="phone-screen">{children}</div></div>;
}

/** A looping screen recording that only loads and plays while it is on screen. */
export function Clip({ lang, name, label }: { lang: Lang; name: ClipName; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const still = useReducedMotion();
  const media = `/media/${content[lang].media}/${name}`;
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (inView && !still) video.play().catch(() => {});
    else video.pause();
  }, [inView, still]);
  return (
    <Phone>
      <video
        ref={ref}
        src={`${media}.mp4`}
        poster={`${media}.jpg`}
        width={480}
        height={1044}
        muted
        loop
        playsInline
        controls={!!still}
        preload="none"
        aria-label={label}
      />
    </Phone>
  );
}
