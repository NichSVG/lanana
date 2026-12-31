import Link from "next/link";
import { cacheLife } from "next/cache";
import type { Property, SiteSettings } from "@/lib/types";
import { ArrowUpRight } from "./icons";
import { Logo } from "./ui";

export function Footer({ settings: s, properties }: { settings: SiteSettings; properties: Property[] }) {
  const wa = s.whatsapp?.replace(/\D/g, "");
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="logo">
              <Logo variant="white" alt={s.name} />
              {s.tagline && <small>{s.tagline}</small>}
            </div>
            {s.footerBlurb && <p style={{ marginTop: "1.6rem", maxWidth: "32ch" }}>{s.footerBlurb}</p>}
          </div>
          <div>
            <h5>Visit</h5>
            {s.address && <p style={{ whiteSpace: "pre-line" }}>{s.address}</p>}
            <ul style={{ marginTop: "1rem" }}>
              {s.phone && (
                <li>
                  <a href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a>
                </li>
              )}
              {wa && (
                <li>
                  <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener">
                    WhatsApp <ArrowUpRight />
                  </a>
                </li>
              )}
              {s.email && (
                <li>
                  <a href={`mailto:${s.email}`}>{s.email}</a>
                </li>
              )}
            </ul>
          </div>
          <div>
            <h5>Explore</h5>
            <ul>
              {(s.navigation ?? []).map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Our Properties</h5>
            <ul>
              {properties.map((p) => (
                <li key={p.url}>
                  <a href={p.url} target="_blank" rel="noopener">
                    {p.name} <ArrowUpRight />
                  </a>
                </li>
              ))}
              {s.instagram && (
                <li>
                  <a href={s.instagram} target="_blank" rel="noopener">
                    Instagram <ArrowUpRight />
                  </a>
                </li>
              )}
              <li>
                <Link href="/#reserve">Reservations</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-base">
          <span>
            © <Year /> {s.name}
            {!s.groupName && s.operator ? ` · ${s.operator}` : ""}
          </span>
          {s.groupName && <span>{s.groupName}</span>}
        </div>
      </div>
    </footer>
  );
}

/** Cached so the static shell can be prerendered; refreshes daily. */
async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
