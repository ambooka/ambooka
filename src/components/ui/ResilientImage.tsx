"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type Props = ImageProps & { fallbackSrc?: string; fallbackAlt?: string };

export default function ResilientImage({src, fallbackSrc="/icons/3d/code-blocks.svg", fallbackAlt, alt, onError, unoptimized, ...props}: Props) {
  const valid = typeof src !== "string" || (/^\/(?!\/)/.test(src) || /^https:\/\//i.test(src));
  const [failedSrc, setFailedSrc] = useState<ImageProps["src"] | null>(null);
  const fallback = !valid || failedSrc === src;
  const current = fallback ? fallbackSrc : src;
  return <Image {...props} key={typeof current === "string" ? current : undefined} src={current} alt={fallback ? (fallbackAlt ?? alt) : alt}
    unoptimized={unoptimized || (typeof current === "string" && (/^https:\/\//i.test(current) || current.endsWith(".svg")))}
    onError={(event) => { if (!fallback) setFailedSrc(src); onError?.(event); }} />;
}
