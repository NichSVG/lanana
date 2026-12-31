import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo, Rich, formatIDR } from "@/components/ui";
import { getSettings, getSuite, getSuiteSlugs, getSuites } from "@/lib/data";
import { ArrowLeft } from "@/components/icons";

export async function generateStaticParams() {
  return (await getSuiteSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/rooms/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const suite = await getSuite(slug);
  if (!suite) return {};
  return {
    title: suite.title,
    description: suite.shortDescription,
    alternates: { canonical: `/rooms/${slug}` },
    openGraph: { url: `/rooms/${slug}`, images: [suite.image.url] },
  };
}

export default async function RoomPage({ params }: PageProps<"/rooms/[slug]">) {
  const { slug } = await params;
  const [suite, all, settings] = await Promise.all([getSuite(slug), getSuites(), getSettings()]);
  if (!suite) notFound();
  const others = all.filter((s) => s.slug !== suite.slug).slice(0, 3);

  return (
    <>
      <section className="suite-hero">
        <div className="suite-hero-img" data-depth="-16" suppressHydrationWarning>
          <Photo img={suite.image} priority />
        </div>
        <div className="copy">
          <div className="wrap">
            <h1 className="words">
              <Rich text={suite.title} split />
            </h1>
            <div className="suite-facts">
              {suite.size && <span>{suite.size} m²</span>}
              {suite.highlights?.map((h) => <span key={h}>{h}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="pad">
        <div className="wrap">
          <Link href="/#rooms" className="link-line back">
            <ArrowLeft /> All rooms
          </Link>
          <div className="suite-layout">
            <div className="prose">
              {suite.shortDescription && (
                <h2 className="reveal" style={{ fontSize: "clamp(2rem,3.4vw,3.2rem)", marginBottom: "2rem" }}>
                  {suite.shortDescription}
                </h2>
              )}
              {suite.description?.map((p, i) => (
                <p key={i} className="reveal d1">
                  {p}
                </p>
              ))}
              {!!suite.gallery?.length && (
                <div className="suite-gallery">
                  {suite.gallery.map((g) => (
                    <figure key={g.url} className="reveal">
                      <Photo img={g} sizes="(max-width:820px) 50vw, 30vw" />
                    </figure>
                  ))}
                </div>
              )}
            </div>
            <aside className="suite-aside reveal d1">
              {suite.priceFrom && (
                <>
                  <div className="from">From, per night</div>
                  <div className="amount">{formatIDR(suite.priceFrom)}</div>
                </>
              )}
              {!!suite.amenities?.length && (
                <ul>
                  {suite.amenities.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              )}
              {settings.bookingUrl ? (
                <a href={settings.bookingUrl} target="_blank" rel="noopener" className="btn btn-solid">
                  Book this room
                </a>
              ) : (
                <Link href="/#reserve" className="btn btn-solid">
                  Book this room
                </Link>
              )}
            </aside>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="dark pad">
          <div className="wrap">
            <h2 style={{ margin: "0 0 3.5rem" }}>
              Continue <em>exploring</em>.
            </h2>
            <div className="others">
              {others.map((s) => (
                <Link key={s.slug} href={`/rooms/${s.slug}`} className="suite reveal" data-tilt data-cursor="View">
                  <div className="suite-img curtain">
                    <span className="glare" aria-hidden />
                    <Photo img={s.image} sizes="(max-width:820px) 100vw, 33vw" />
                  </div>
                  <div className="suite-body">
                    <h3>{s.title}</h3>
                    {s.priceFrom && (
                      <div className="price">
                        <span>From</span>
                        <b>{formatIDR(s.priceFrom)}</b>
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
