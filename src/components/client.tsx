"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import type { Img, SiteSettings, Testimonial } from "@/lib/types";
import { Photo } from "./ui";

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
  return (
    <>
      <header className={`nav${scrolled || solid ? " scrolled" : ""}`}>
        <div className="wrap">
          <ul className="left">
            {links.map((l) => (
              <li key={l.href + l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <Link href="/" className="logo">
            <b>{settings.name.toUpperCase()}</b>
            {settings.tagline && <small>{settings.tagline}</small>}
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
      <nav className={`drawer${open ? " open" : ""}`} aria-hidden={!open}>
        <button className="close" onClick={() => setOpen(false)}>
          Close ✕
        </button>
        {links.map((l) => (
          <Link key={l.href + l.label} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link href="/#reserve" onClick={() => setOpen(false)}>
          {settings.reserveLabel || "Book Now"}
        </Link>
      </nav>
    </>
  );
}

/* ---------- Hero slideshow ---------- */
export function HeroSlides({ slides }: { slides: Img[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [slides.length]);
  return (
    <div className="hero-slides">
      {slides.map((s, n) => (
        <div key={s.url} className={`slide${n === i ? " on" : ""}`}>
          <Photo img={s} priority={n === 0} />
        </div>
      ))}
    </div>
  );
}

/* ---------- Booking bar ---------- */
const iso = (d: Date) => d.toISOString().slice(0, 10);

export function BookingForm({ bookingUrl, suites }: { bookingUrl?: string; suites: string[] }) {
  const [arr, setArr] = useState("");
  const [dep, setDep] = useState("");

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
        <select>
          <option>Any room</option>
          {suites.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <button className="btn btn-solid" type="submit">
        Check Availability
      </button>
    </form>
  );
}

/* ---------- Testimonials ---------- */
export function Quotes({ quotes }: { quotes: Testimonial[] }) {
  const [i, setI] = useState(0);
  const [fade, setFade] = useState(false);
  const go = (n: number) => {
    setFade(true);
    setTimeout(() => {
      setI(n);
      setFade(false);
    }, 450);
  };
  useEffect(() => {
    if (quotes.length < 2) return;
    const t = setInterval(() => go((i + 1) % quotes.length), 7000);
    return () => clearInterval(t);
  }, [i, quotes.length]);
  const q = quotes[i];
  if (!q) return null;
  return (
    <>
      <blockquote style={{ opacity: fade ? 0 : 1 }}>“{q.quote}”</blockquote>
      <cite style={{ opacity: fade ? 0 : 1 }}>
        — {[q.author, q.source].filter(Boolean).join(" · ")}
      </cite>
      {quotes.length > 1 && (
        <div className="dots">
          {quotes.map((_, n) => (
            <button key={n} aria-label={`Quote ${n + 1}`} className={n === i ? "on" : ""} onClick={() => go(n)} />
          ))}
        </div>
      )}
    </>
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
      <button type="submit">Subscribe →</button>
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
