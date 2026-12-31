import Link from "next/link";
import { Fragment } from "react";
import { BookingForm, HeroSlides, NewsletterForm, Parallax, Quotes, Stars } from "@/components/client";
import { Carousel, CountUp, Gallery } from "@/components/interactive";
import { Photo, Rich, formatIDR } from "@/components/ui";
import { getExperiences, getHome, getProperties, getSettings, getSuites, getTestimonials } from "@/lib/data";
import { ArrowUpRight, Leaf } from "@/components/icons";

const delay = (i: number) => ["", " d1", " d2", " d3"][i % 4];

export default async function Home() {
  const [home, settings, suites, experiences, quotes, properties] = await Promise.all([
    getHome(),
    getSettings(),
    getSuites(),
    getExperiences(),
    getTestimonials(),
    getProperties(),
  ]);
  const { hero, intro, house, suitesSection, experiencesSection, wellness, dining, propertiesSection, newsletter } = home;
  const gallery = home.gallery ?? [];

  return (
    <>
      {/* HERO */}
      <section className="hero" id="top">
        <div className="hero-stage">
          <HeroSlides slides={hero.slides} />
          <div className="hero-copy" data-depth="14" suppressHydrationWarning>
            <h1 className="words">
              <Rich text={hero.heading} split />
            </h1>
            <p className="hero-in" style={{ animationDelay: "1.3s" }}>
              {hero.subheading}
            </p>
          </div>
          <div className="scroll-cue" />
        </div>
        <BookingForm bookingUrl={settings.bookingUrl} rooms={suites.map(({ title, priceFrom }) => ({ title, priceFrom }))} />
      </section>

      {/* INTRO */}
      <section className="intro pad">
        <div className="wrap">
          <h2 className="reveal d1 words">
            <Rich text={intro.heading} split />
          </h2>
          {intro.body?.map((p, i) => (
            <p key={i} className="reveal d2">
              {p}
            </p>
          ))}
          <div className="ornament reveal d3" />
          {!!intro.stats?.length && (
            <div className="stats reveal d3">
              {intro.stats.map((s, i) => (
                <div key={i}>
                  <b>
                    <CountUp value={s.value} />
                    {s.suffix && <small style={{ fontSize: "1.4rem" }}>{s.suffix}</small>}
                  </b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* MARQUEE */}
      {!!home.amenities?.length && (
        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <span key={k}>
                {home.amenities!.map((a) => (
                  <Fragment key={a.title}>
                    <i>{a.title}</i>
                    <b>
                      <Leaf />
                    </b>
                  </Fragment>
                ))}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* SUITES */}
      <section className="dark pad" id="rooms">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 className="reveal d1 words">
                <Rich text={suitesSection.heading} split />
              </h2>
            </div>
            <p className="reveal d2">{suitesSection.body}</p>
          </div>
          <div className="suites">
            {suites.map((s, i) => (
              <Link key={s.slug} href={`/rooms/${s.slug}`} className={`suite reveal${delay(i)}`} data-tilt data-cursor="View">
                <div className="suite-img curtain">
                  <span className="glare" aria-hidden />
                  <Photo img={s.image} sizes="(max-width:520px) 100vw, (max-width:1100px) 50vw, 25vw" />
                </div>
                <div className="suite-body">
                  <h3>{s.title}</h3>
                  <div className="meta">
                    {s.size && <span>{s.size} m²</span>}
                    {s.highlights?.map((h) => <span key={h}>{h}</span>)}
                  </div>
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

      {/* THE HOUSE */}
      <section className="pad">
        <div className="wrap split">
          <div className="split-media reveal curtain">
            <Photo img={house.image} sizes="(max-width:820px) 100vw, 55vw" />
            {house.insetImage && (
              <div className="inset">
                <Photo img={house.insetImage} sizes="25vw" />
              </div>
            )}
          </div>
          <div>
            <h2 className="reveal d1 words">
              <Rich text={house.heading} split />
            </h2>
            {house.body?.map((p, i) => (
              <p key={i} className="reveal d2">
                {p}
              </p>
            ))}
            {house.linkLabel && (
              <Link href="/#explore" className="link-line reveal d3">
                {house.linkLabel}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="pad" id="explore" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 className="reveal d1 words">
                <Rich text={experiencesSection.heading} split />
              </h2>
            </div>
            <p className="reveal d2">{experiencesSection.body}</p>
          </div>
          <Carousel label="Things to do around Bali">
            {experiences.map((e, i) => (
              <article key={e.title} className={`exp reveal${delay(i)}`}>
                <div className="exp-img curtain">
                  {e.tag && <span className="tag" style={{ zIndex: 1 }}>{e.tag}</span>}
                  <Photo img={e.image} sizes="(max-width:820px) 80vw, 30vw" />
                </div>
                <h3>{e.title}</h3>
                <p>{e.description}</p>
              </article>
            ))}
          </Carousel>
        </div>
      </section>

      {/* WELLNESS */}
      <section className="banner" id="wellness">
        <Parallax img={wellness.image} />
        <div className="banner-copy">
          <h2 className="reveal d1 words">
            <Rich text={wellness.heading} split />
          </h2>
          <p className="reveal d2">{wellness.body}</p>
          {wellness.buttonLabel && (
            <Link href="/#reserve" className="btn reveal d3">
              {wellness.buttonLabel}
            </Link>
          )}
        </div>
      </section>

      {/* DINING + AMENITIES */}
      <section className="pad" id="dining">
        <div className="wrap split flip">
          <div className="split-media reveal curtain">
            <Photo img={dining.image} sizes="(max-width:820px) 100vw, 50vw" />
          </div>
          <div>
            <h2 className="reveal d1 words">
              <Rich text={dining.heading} split />
            </h2>
            {dining.body?.map((p, i) => (
              <p key={i} className="reveal d2">
                {p}
              </p>
            ))}
            {dining.linkLabel && (
              <Link href="/#reserve" className="link-line reveal d3">
                {dining.linkLabel}
              </Link>
            )}
          </div>
        </div>
        {!!home.amenities?.length && (
          <div className="wrap" id="facilities">
            <div className="amen">
              {home.amenities.map((a, i) => (
                <div key={i} className={`reveal${delay(i % 3)}`}>
                  <h4>{a.title}</h4>
                  <p>{a.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* GALLERY */}
      {gallery.length > 0 && (
        <section className="pad" style={{ paddingTop: 0 }}>
          <Gallery images={gallery} more={settings.instagram ? { href: settings.instagram, label: "More on Instagram" } : undefined} />
        </section>
      )}

      {/* QUOTES */}
      {quotes.length > 0 && (
        <section className="testimonials pad" id="reviews">
          <div className="wrap">
            <Quotes
              quotes={quotes}
              intro={
                <>
                  <h2 className="reveal d1 words">
                    <Rich text={home.testimonialsHeading} split />
                  </h2>
                  {home.reviewSummary?.score ? (
                    <a
                      className="t-score reveal d2"
                      href={home.reviewSummary.url || undefined}
                      target={home.reviewSummary.url ? "_blank" : undefined}
                      rel="noopener"
                    >
                      <b>{home.reviewSummary.score.toFixed(1)}</b>
                      <span>
                        <Stars rating={Math.round(home.reviewSummary.score)} />
                        <small>
                          {home.reviewSummary.count ? `${home.reviewSummary.count} reviews` : "Guest rating"}
                          {home.reviewSummary.source ? ` on ${home.reviewSummary.source}` : ""}
                        </small>
                      </span>
                    </a>
                  ) : null}
                </>
              }
            />
          </div>
        </section>
      )}

      {/* OUR PROPERTIES */}
      {properties.length > 0 && (
        <section className="properties pad" id="properties">
          <div className="wrap">
            <div className="section-head">
              <div>
                <h2 className="reveal d1 words">
                  <Rich text={propertiesSection.heading} split />
                </h2>
              </div>
              <p className="reveal d2">{propertiesSection.body}</p>
            </div>
            <div className="property-grid">
              {properties.map((p, i) => (
                <a key={p.url} href={p.url} target="_blank" rel="noopener" className={`property reveal${delay(i)}`} data-cursor="Visit">
                  <div className="property-img curtain">
                    <Photo img={p.image} sizes="(max-width:820px) 100vw, 50vw" />
                  </div>
                  <div className="property-body">
                    <h3>{p.name}</h3>
                    {(p.category || p.location) && <div className="meta">{[p.category, p.location].filter(Boolean).join(" · ")}</div>}
                    {p.description && <p>{p.description}</p>}
                    <div className="property-foot">
                      {p.priceFrom ? <span>From {formatIDR(p.priceFrom)} / night</span> : <span />}
                      <span className="link-line">
                        Visit website <ArrowUpRight />
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NEWSLETTER */}
      <section className="letter pad">
        <div className="wrap">
          <h2 className="reveal d1 words">
            <Rich text={newsletter.heading} split />
          </h2>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
