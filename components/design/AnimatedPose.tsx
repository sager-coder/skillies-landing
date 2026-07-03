"use client";

import { useEffect, useState } from "react";

/**
 * Progressive Skillie pose: renders the lightweight still immediately (keeps
 * LCP + first paint cheap), then swaps in the animated WebP after it has fully
 * downloaded and decoded. The swap is skipped for prefers-reduced-motion, and
 * deferred to idle time so the animation never competes with LCP resources.
 * Still and anim are rendered from the same 3D frame, so the swap is seamless.
 */
export function AnimatedPose({
  still,
  anim,
  alt = "",
  className,
  ...imgProps
}: { still: string; anim: string } & React.ImgHTMLAttributes<HTMLImageElement>) {
  const [src, setSrc] = useState(still);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    let img: HTMLImageElement | null = null;
    // Small delay keeps the animated file out of the LCP critical path.
    const handle = window.setTimeout(() => {
      img = new Image();
      img.onload = () => { if (alive) setSrc(anim); };
      img.src = anim;
    }, 1200);
    return () => {
      alive = false;
      if (img) img.onload = null;
      clearTimeout(handle);
    };
  }, [anim]);

  return <img className={className} src={src} alt={alt} {...imgProps} />;
}
