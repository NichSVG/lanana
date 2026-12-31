"use client";

/**
 * Interactive layer: scroll progress, custom cursor, magnetic buttons, 3D tilt,
 * mouse parallax, count-up numbers, draggable carousel, gallery lightbox and
 * the mobile booking bar. Everything is disabled for prefers-reduced-motion,
 * and pointer effects only run on devices with a precise pointer (mouse/trackpad).
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Img } from "@/lib/types";
import { Photo } from "./ui";
import { ArrowLeft, ArrowRight, ArrowUpRight, Close as CloseIcon } from "./icons";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(pointer: fine)").matches;

/* ---------- Global pointer + scroll effects ---------- */
export function Effects() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const motion = !reducedMotion();
    const fine = finePointer() && motion;
    document.documentElement.classList.toggle("has-cursor", fine);

    let raf = 0;
    let lastY = window.scrollY;
    let velocity = 0;
    const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
    const ring = { x: mouse.x, y: mouse.y };

    // Scroll progress + scroll-velocity skew for marquees
    const loop = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      if (motion) {
        velocity += (scrollY - lastY - velocity) * 0.15;
        lastY = scrollY;
        const v = Math.max(-1, Math.min(1, velocity / 40));
        document.documentElement.style.setProperty("--scroll-v", v.toFixed(3));
      }
      if (fine && cursor.current) {
        ring.x += (mouse.x - ring.x) * 0.18;
        ring.y += (mouse.y - ring.y) * 0.18;
        cursor.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    if (!motion) return () => cancelAnimationFrame(raf);

    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      const t = e.target as HTMLElement;

      // Mouse parallax ([data-depth])
      const dx = e.clientX / innerWidth - 0.5;
      const dy = e.clientY / innerHeight - 0.5;
      document.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
        const d = Number(el.dataset.depth) || 0;
        el.style.translate = `${dx * d}px ${dy * d}px`;
      });

      if (!fine) return;

      // Cursor label ([data-cursor]) and hover state
      const area = t.closest<HTMLElement>("[data-cursor]");
      const hover = t.closest("a, button, input, select, [data-cursor]");
      cursor.current?.classList.toggle("is-hover", !!hover);
      cursor.current?.classList.toggle("is-label", !!area);
      if (label.current) label.current.textContent = area?.dataset.cursor ?? "";

      // Magnetic buttons
      const m = t.closest<HTMLElement>(".btn, .magnetic");
      if (magnet && magnet !== m) magnet.style.translate = "";
      magnet = m;
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`;
      }

      // 3D tilt cards
      const tl = t.closest<HTMLElement>("[data-tilt]");
      if (tilt && tilt !== tl) resetTilt(tilt);
      tilt = tl;
      if (tl) {
        const r = tl.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        tl.style.setProperty("--rx", `${(0.5 - py) * 7}deg`);
        tl.style.setProperty("--ry", `${(px - 0.5) * 9}deg`);
        tl.style.setProperty("--mx", `${px * 100}%`);
        tl.style.setProperty("--my", `${py * 100}%`);
        tl.classList.add("tilting");
      }
    };
    const resetTilt = (el: HTMLElement) => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.classList.remove("tilting");
    };
    const onLeave = () => {
      cursor.current?.classList.add("is-hidden");
      if (magnet) magnet.style.translate = "";
      if (tilt) resetTilt(tilt);
    };
    const onEnter = () => cursor.current?.classList.remove("is-hidden");
    const onDown = () => cursor.current?.classList.add("is-down");
    const onUp = () => cursor.current?.classList.remove("is-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.documentElement.addEventListener("pointerenter", onEnter);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.removeEventListener("pointerenter", onEnter);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [pathname]);

  return (
    <>
      <div className="scroll-progress" ref={bar} aria-hidden />
      <div className="cursor is-hidden" ref={cursor} aria-hidden>
        <span ref={label} />
      </div>
    </>
  );
}

/* ---------- Count-up number (renders final value for SEO / no-JS) ---------- */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^(\d+)(.*)$/);
    if (!el || !m || reducedMotion()) return;
    const target = Number(m[1]);
    const rest = m[2];
    el.textContent = `0${rest}`;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1600);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(target * eased)}${rest}`;
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return <span ref={ref}>{value}</span>;
}

/* ---------- Draggable carousel with arrows + progress ---------- */
export function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.addEventListener("scroll", update, { passive: true });

    // Mouse drag to scroll (touch already scrolls natively)
    let down = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.classList.add("dragging");
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      down = false;
      el.classList.remove("dragging");
    };
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", update);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 24), behavior: reducedMotion() ? "auto" : "smooth" });
  };

  return (
    <div className="carousel" role="region" aria-label={label}>
      <div className="exp-track" ref={track} data-cursor="Drag">
        {children}
      </div>
      <div className="carousel-ui">
        <div className="carousel-bar">
          <span style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
        </div>
        <div className="carousel-arrows">
          <button className="arrow magnetic" onClick={() => go(-1)} disabled={edges.start} aria-label="Previous">
            <ArrowLeft />
          </button>
          <button className="arrow magnetic" onClick={() => go(1)} disabled={edges.end} aria-label="Next">
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Gallery with lightbox ---------- */
export function Gallery({ images, more }: { images: Img[]; more?: { href: string; label: string } }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = () => setOpen(null);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", key);
    };
  }, [open, step]);

  // Swipe on touch
  const touchX = useRef(0);

  return (
    <>
      <div className="wrap gallery">
        {images.slice(0, 5).map((g, i) => (
          <figure key={g.url} className={`g${i + 1} reveal curtain`} data-cursor="View">
            <button className="gallery-btn" onClick={() => setOpen(i)} aria-label={`Open photo: ${g.alt || i + 1}`}>
              <Photo img={g} sizes="(max-width:820px) 100vw, 40vw" />
            </button>
          </figure>
        ))}
        {more && (
          <figure className="g6 reveal">
            <a href={more.href} target="_blank" rel="noopener" className="link-line">
              {more.label} <ArrowUpRight />
            </a>
          </figure>
        )}
      </div>

      <div
        className={`lightbox${open !== null ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={open === null}
        onClick={(e) => e.target === e.currentTarget && close()}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        }}
      >
        {open !== null && (
          <>
            <div className="lightbox-img" key={open}>
              <Photo img={images[open]} sizes="90vw" />
            </div>
            <div className="lightbox-bar">
              <span>
                {String(open + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                {images[open].alt ? ` — ${images[open].alt}` : ""}
              </span>
              <span className="lightbox-nav">
                <button className="arrow" onClick={() => step(-1)} aria-label="Previous photo">
                  <ArrowLeft />
                </button>
                <button className="arrow" onClick={() => step(1)} aria-label="Next photo">
                  <ArrowRight />
                </button>
                <button className="lightbox-close" onClick={close}>
                  Close <CloseIcon />
                </button>
              </span>
            </div>
          </>
        )}
      </div>
    </>
  );
}

/* ---------- Sticky booking bar on mobile ---------- */
export function MobileBookBar({ label, fromText, whatsapp }: { label: string; fromText?: string; whatsapp?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const reserve = document.getElementById("reserve");
      const past = scrollY > innerHeight * 0.8;
      const atForm = reserve ? Math.abs(reserve.getBoundingClientRect().top - innerHeight / 2) < innerHeight / 2 : false;
      setShow(past && !atForm);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const wa = whatsapp?.replace(/\D/g, "");
  return (
    <>
      <div className={`mobile-book${show ? " show" : ""}`}>
        {fromText && <span>{fromText}</span>}
        <Link href="/#reserve" className="btn btn-solid">
          {label}
        </Link>
      </div>
      {wa && (
        <a className="wa-float magnetic" href={`https://wa.me/${wa}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden>
            <path
              fill="currentColor"
              d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z"
            />
          </svg>
        </a>
      )}
    </>
  );
}
