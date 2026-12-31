"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import type { Img, SiteSettings, Testimonial } from "@/lib/types";
import { Logo, Photo } from "./ui";
import { ArrowLeft, ArrowRight, Close as CloseIcon } from "./icons";

/* ---------- Toast ---------- */
export function toast(msg: string) {
  window.dispatchEvent(new CustomEvent("toast", { detail: msg }));
}

export function Toaster() {
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const on = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      setShow(true);
      clearTimeout(t);
      t = setTimeout(() => setShow(false), 3600);
    };
    window.addEventListener("toast", on);
    return () => window.removeEventListener("toast", on);
  }, []);
  return (
    <div className={`toast${show ? " show" : ""}`} role="status">
      {msg}
    </div>
  );
}

/* ---------- Scroll reveal + intro veil ---------- */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    document.body.classList.add("loaded");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

/* ---------- Navigation ---------- */
export function Nav({ settings, solid }: { settings: SiteSettings; solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const links = settings.navigation ?? [];
  const pathname = usePathname();
  const [active, setActive] = useState("");
  const hrefs = links.map((l) => l.href).join("|");
  useEffect(() => {
    const ids = hrefs.split("|").map((h) => h.split("#")[1]).filter(Boolean);
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [hrefs, pathname]);
  return (
    <>
      <header className={`nav${scrolled || solid ? " scrolled" : ""}`}>
        <div className="wrap">
          <ul className="left">
            {links.map((l) => (
              <li key={l.href + l.label}>
                <Link href={l.href} className={pathname === "/" && active && l.href.endsWith(`#${active}`) ? "active" : ""}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/" className="logo" aria-label={`${settings.name} home`}>
            <Logo variant="white" alt="" className="logo-light" priority />
            <Logo variant="color" alt="" className="logo-dark" priority />
          </Link>
          <div className="nav-right">
            <Link href="/#reserve" className="btn">
              {settings.reserveLabel || "Book Now"}
            </Link>
            <button className="burger" aria-label="Open menu" onClick={() => setOpen(true)}>
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <nav className={`drawer${open ? " open" : ""}`} aria-hidden={!open} inert={!open}>
        <Link href="/" className="drawer-logo" onClick={() => setOpen(false)} aria-label={`${settings.name} home`}>
          <Logo variant="white" alt="" />
        </Link>
        <button className="close" onClick={() => setOpen(false)}>
          Close <CloseIcon />
        </button>
        {links.map((l) => (
          <Link key={l.href + l.label} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link href="/#reserve" className="btn btn-solid drawer-book" onClick={() => setOpen(false)}>
          {settings.reserveLabel || "Book Now"}
        </Link>
      </nav>
    </>
  );
}

/* ---------- Hero slideshow ---------- */
const SLIDE_MS = 6500;

export function HeroSlides({ slides }: { slides: Img[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  useEffect(() => {
    if (n < 2 || paused) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, n, paused]);
  const pad = (x: number) => String(x).padStart(2, "0");
  return (
    <>
      <div className="hero-slides" data-depth="-18" suppressHydrationWarning>
        {slides.map((s, k) => (
          <div key={s.url} className={`slide${k === i ? " on" : ""}`}>
            <Photo img={s} priority={k === 0} />
          </div>
        ))}
      </div>
      {n > 1 && (
        <div className="hero-controls" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <span className="hero-count">
            <b>{pad(i + 1)}</b> / {pad(n)}
          </span>
          <div className="hero-bars">
            {slides.map((s, k) => (
              <button key={s.url} aria-label={`Show slide ${k + 1}`} className={k === i ? "on" : k < i ? "done" : ""} onClick={() => setI(k)}>
                <span key={k === i ? `${i}-${paused}` : undefined} style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }} />
              </button>
            ))}
          </div>
          <div className="hero-arrows">
            <button className="arrow magnetic" aria-label="Previous slide" onClick={() => setI((i - 1 + n) % n)}>
              <ArrowLeft />
            </button>
            <button className="arrow magnetic" aria-label="Next slide" onClick={() => setI((i + 1) % n)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------- Booking bar ---------- */
const iso = (d: Date) => d.toISOString().slice(0, 10);

type RoomOption = { title: string; priceFrom?: number };
const nightsBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

export function BookingForm({ bookingUrl, rooms }: { bookingUrl?: string; rooms: RoomOption[] }) {
  const [arr, setArr] = useState("");
  const [dep, setDep] = useState("");
  const [room, setRoom] = useState("");

  const nights = arr && dep ? nightsBetween(arr, dep) : 0;
  const priced = rooms.filter((r) => r.priceFrom);
  const chosen = rooms.find((r) => r.title === room);
  const nightly = chosen?.priceFrom ?? (priced.length ? Math.min(...priced.map((r) => r.priceFrom!)) : 0);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (arr < iso(new Date())) return toast("Please choose an arrival date from today onwards.");
    if (dep <= arr) return toast("Departure must be after arrival.");
    if (bookingUrl) {
      window.open(bookingUrl, "_blank", "noopener");
    } else {
      toast("Online booking opens soon — set the booking engine URL in Sanity › Site settings.");
    }
  }

  return (
    <form className="booking" id="reserve" onSubmit={submit}>
      <label>
        Arrival
        <input type="date" value={arr} onChange={(e) => setArr(e.target.value)} required />
      </label>
      <label>
        Departure
        <input type="date" value={dep} min={arr || undefined} onChange={(e) => setDep(e.target.value)} required />
      </label>
      <label>
        Guests
        <select defaultValue="2 Adults">
          <option>1 Adult</option>
          <option>2 Adults</option>
          <option>2 Adults · 1 Child</option>
          <option>Family (4)</option>
        </select>
      </label>
      <label>
        Room
        <select value={room} onChange={(e) => setRoom(e.target.value)}>
          <option value="">Any room</option>
          {rooms.map((r) => (
            <option key={r.title} value={r.title}>
              {r.title}
            </option>
          ))}
        </select>
      </label>
      <button className="btn btn-solid" type="submit">
        Check Availability
      </button>
      <div className={`booking-summary${nights > 0 && nightly ? " show" : ""}`} aria-live="polite">
        {nights > 0 && nightly ? (
          <>
            <span>
              {nights} night{nights > 1 ? "s" : ""} · {chosen?.title ?? "best available room"}
            </span>
            <span>
              Estimated from <b>IDR {(nights * nightly).toLocaleString("id-ID")}</b>
              <small> · final price confirmed when booking</small>
            </span>
          </>
        ) : null}
      </div>
    </form>
  );
}

/* ---------- Testimonials: stacked, swipeable cards ---------- */
const QUOTE_MS = 7000;
const initials = (name?: string) =>
  (name || "Guest")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

export function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <span className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 24 24" className={n <= rating ? "on" : ""} aria-hidden>
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
        </svg>
      ))}
    </span>
  );
}

export function Quotes({ quotes, intro }: { quotes: Testimonial[]; intro: ReactNode }) {
  const n = quotes.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [drag, setDrag] = useState(0);
  const start = useRef<number | null>(null);
  const dx = useRef(0);

  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);

  useEffect(() => {
    if (n < 2 || paused) return;
    const t = setTimeout(() => go(1), QUOTE_MS);
    return () => clearTimeout(t);
  }, [i, n, paused, go]);

  const onDown = (e: RPointerEvent) => {
    start.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: RPointerEvent) => {
    if (start.current === null) return;
    dx.current = e.clientX - start.current;
    setDrag(dx.current);
  };
  const onUp = () => {
    if (Math.abs(dx.current) > 70) go(dx.current < 0 ? 1 : -1);
    start.current = null;
    dx.current = 0;
    setDrag(0);
  };

  const pad = (x: number) => String(x).padStart(2, "0");

  return (
    <div
      className="t-grid"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="t-intro">
        {intro}
        {n > 1 && (
          <>
            <div className="t-people" role="tablist" aria-label="Choose a guest review">
              {quotes.map((q, k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={k === i}
                  className={`t-avatar${k === i ? " on" : ""}`}
                  onClick={() => setI(k)}
                  title={q.author}
                >
                  {initials(q.author)}
                </button>
              ))}
            </div>
            <div className="t-controls">
              <span className="t-count">
                <b>{pad(i + 1)}</b> / {pad(n)}
              </span>
              <span className="t-timer">
                <span key={`${i}-${paused}`} style={{ animationDuration: `${QUOTE_MS}ms`, animationPlayState: paused ? "paused" : "running" }} />
              </span>
              <button className="arrow magnetic" onClick={() => go(-1)} aria-label="Previous review">
                <ArrowLeft />
              </button>
              <button className="arrow magnetic" onClick={() => go(1)} aria-label="Next review">
                <ArrowRight />
              </button>
            </div>
          </>
        )}
      </div>

      <div className="t-stack" aria-live="polite" data-cursor={n > 1 ? "Drag" : undefined}>
        {quotes.map((q, k) => {
          const o = (k - i + n) % n; // 0 = front
          const state = o === 0 ? "front" : n > 2 && o === n - 1 ? "gone" : o <= 2 ? "back" : "hidden";
          return (
            <figure
              key={k}
              className={`t-card ${state}`}
              style={{ "--o": o, ...(o === 0 && drag ? { translate: `${drag}px 0`, rotate: `${drag / 40}deg`, transition: "none" } : {}) } as CSSProperties}
              aria-hidden={o !== 0}
              onPointerDown={o === 0 ? onDown : undefined}
              onPointerMove={o === 0 ? onMove : undefined}
              onPointerUp={o === 0 ? onUp : undefined}
              onPointerCancel={o === 0 ? onUp : undefined}
            >
              <span className="t-mark" aria-hidden>
                “
              </span>
              <Stars rating={q.rating ?? 5} />
              <blockquote>{q.quote}</blockquote>
              <figcaption>
                <span className="t-initials">{initials(q.author)}</span>
                <span className="t-who">
                  <b>{q.author || "Guest"}</b>
                  {q.stayDetail && <small>{q.stayDetail}</small>}
                </span>
                {q.source && <span className="t-source">{q.source}</span>}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Newsletter ---------- */
export function NewsletterForm() {
  return (
    <form
      className="reveal d2"
      onSubmit={(e) => {
        e.preventDefault();
        (e.target as HTMLFormElement).reset();
        toast("Thank you — you'll hear from us soon.");
      }}
    >
      <input type="email" placeholder="Your email address" required aria-label="Email address" />
      <button type="submit">
        Subscribe <ArrowRight />
      </button>
    </form>
  );
}

/* ---------- Parallax background ---------- */
export function Parallax({ img }: { img?: Img | null }) {
  const [y, setY] = useState(0);
  useEffect(() => {
    const el = document.getElementById("wellness");
    const on = () => el && setY(el.getBoundingClientRect().top * -0.15);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="bg" style={{ transform: `translateY(${y}px)` }}>
      <Photo img={img} />
    </div>
  );
}
