import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import type { Img } from "@/lib/types";

/**
 * Renders "*word*" as an accent-coloured italic and "\n" as a line break.
 * With `split`, each word is wrapped for a staggered rise-in animation.
 */
export function Rich({ text, split }: { text?: string; split?: boolean }) {
  if (!text) return null;
  let w = 0;
  const word = (t: string, key: string, italic?: boolean) => {
    const inner = italic ? <em>{t}</em> : t;
    if (!split) return <Fragment key={key}>{inner}</Fragment>;
    return (
      <span key={key} className="w">
        <span style={{ "--i": w++ } as CSSProperties}>{inner}</span>
      </span>
    );
  };
  return (
    <>
      {text.split("\n").map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line.split(/(\*[^*]+\*)/g).map((part, i) => {
            const italic = part.startsWith("*") && part.endsWith("*") && part.length > 2;
            const clean = italic ? part.slice(1, -1) : part;
            if (!split) return word(clean, `${i}`, italic);
            return clean
              .split(/(\s+)/)
              .map((t, j) => (/^\s+$/.test(t) || !t ? t : word(t, `${i}-${j}`, italic)));
          })}
        </Fragment>
      ))}
    </>
  );
}

/** Fills its (position: relative) parent with a cover-cropped image, honoring the Sanity hotspot. */
export function Photo({ img, sizes = "100vw", priority, className }: { img?: Img | null; sizes?: string; priority?: boolean; className?: string }) {
  if (!img?.url) return null;
  return (
    <Image
      src={img.url}
      alt={img.alt || ""}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      placeholder={img.lqip ? "blur" : "empty"}
      blurDataURL={img.lqip || undefined}
      style={{ objectFit: "cover", objectPosition: img.hotspot ? `${img.hotspot.x * 100}% ${img.hotspot.y * 100}%` : "center" }}
    />
  );
}

export const formatIDR = (n?: number) => (n ? `IDR ${n.toLocaleString("id-ID")}` : "");

/* ---------- Brand logo ---------- */
const LOGOS = {
  color: "/brand/lanana-logo-color.png",
  white: "/brand/lanana-logo-white.png",
  black: "/brand/lanana-logo-black.png",
} as const;

/** The La Nana by Aralea wordmark. Source files are 1200×328 transparent PNGs. */
export function Logo({ variant = "color", alt = "La Nana by Aralea", className, priority }: { variant?: keyof typeof LOGOS; alt?: string; className?: string; priority?: boolean }) {
  return <Image src={LOGOS[variant]} alt={alt} width={1200} height={328} className={className} priority={priority} sizes="240px" />;
}
