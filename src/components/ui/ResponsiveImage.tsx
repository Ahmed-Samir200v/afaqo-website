"use client";
/* eslint-disable @next/next/no-img-element -- static export uses generated AVIF/WebP sources rather than a runtime image API. */

import { forwardRef, type CSSProperties, type ImgHTMLAttributes } from "react";
import { optimizedImages } from "@/lib/optimized-image-manifest";

type ResponsiveImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  src: string;
  width?: number;
  height?: number;
  fill?: boolean;
  preload?: boolean;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  style?: CSSProperties;
};

/**
 * Mirrors outputName() in scripts/optimize-images.mjs. URLs are encoded because an unescaped space
 * or comma ends a srcset candidate, which makes browsers drop every optimized source.
 */
const variantSet = (src: string, widths: readonly number[], format: "avif" | "webp") => {
  const base = src.replace(/^\/images\//, "/images/optimized/").replace(/\.[^./]+$/, "");
  return widths.map((width) => `${encodeURI(`${base}-${width}.${format}`).replace(/,/g, "%2C")} ${width}w`).join(", ");
};

const ResponsiveImage = forwardRef<HTMLImageElement, ResponsiveImageProps>(function ResponsiveImage(
  { src, alt, fill = false, preload = false, priority = false, sizes, style, className, loading, fetchPriority, width, height, quality, ...props },
  ref,
) {
  // Kept for a compatible migration path from next/image. The static pipeline sets encoding quality.
  void quality;
  // Some callers pass percent-encoded paths; manifest keys are plain.
  const source = decodeURI(src);
  const record = optimizedImages[source];
  const critical = preload || priority || fetchPriority === "high";
  const imageStyle: CSSProperties = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style }
    : { height: "auto", ...style };
  const image = (
    <img
      {...props}
      data-fill={fill ? "" : undefined}
      ref={ref}
      src={src}
      alt={alt}
      className={className}
      width={fill ? undefined : width ?? record?.[0]}
      height={fill ? undefined : height ?? record?.[1]}
      sizes={sizes}
      loading={critical ? "eager" : loading ?? "lazy"}
      fetchPriority={critical ? "high" : fetchPriority ?? "auto"}
      decoding="async"
      style={imageStyle}
    />
  );
  if (!record) return image;
  return (
    <picture style={{ display: "contents" }}>
      <source type="image/avif" srcSet={variantSet(source, record[2], "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={variantSet(source, record[2], "webp")} sizes={sizes} />
      {image}
    </picture>
  );
});

export default ResponsiveImage;
