"use client";

import { useEffect, useRef } from "react";
import mountKoodhLogo from "./koodh-logo-mount";

/** Animated koodh wordmark: code is typed and resolves into the letters. */
export default function KoodhLogo({ autoplay = true, className }: { autoplay?: boolean; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (ref.current && !ref.current.firstChild) mountKoodhLogo(ref.current, { autoplay });
  }, [autoplay]);
  return <span ref={ref} className={`logo ${className ?? ""}`} aria-hidden="true" />;
}
