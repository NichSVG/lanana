import Image from "next/image";
import { Fragment } from "react";
import type { Img } from "@/lib/types";

/** Renders "*word*" as gold italic and "\n" as a line break. */
export function Rich({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <>
      {text.split("\n").map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line.split(/(\*[^*]+\*)/g).map((part, i) =>
            part.startsWith("*") && part.endsWith("*") && part.length > 2 ? <em key={i}>{part.slice(1, -1)}</em> : part
          )}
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
