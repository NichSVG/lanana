import Link from "next/link";
import { BookingForm, HeroSlides, NewsletterForm, Parallax, Quotes } from "@/components/client";
import { Photo, Rich, formatIDR } from "@/components/ui";
import { getExperiences, getHome, getProperties, getSettings, getSuites, getTestimonials } from "@/lib/data";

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
          <div className="hero-copy">
            <div className="eyebrow">{hero.eyebrow}</div>
            <h1>
              <Rich text={hero.heading} />
            </h1>
            <p>{hero.subheading}</p>
          </div>
          <div className="scroll-cue" />
        </div>
        <BookingForm bookingUrl={settings.bookingUrl} suites={suites.map((s) => s.title)} />
      </section>

      {/* INTRO */}
      <section className="intro pad">
        <div className="wrap">
          <div className="eyebrow reveal">{intro.eyebrow}</div>
          <h2 className="reveal d1">
            <Rich text={intro.heading} />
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
                    {s.value}
                    {s.suffix && <small style={{ fontSize: "1.4rem" }}>{s.suffix}</small>}
                  </b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SUITES */}
      <section className="dark pad" id="rooms">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow reveal">{suitesSection.eyebrow}</div>
              <h2 className="reveal d1">
                <Rich text={suitesSection.heading} />
              </h2>
            </div>
            <p className="reveal d2">{suitesSection.body}</p>
          </div>
          <div className="suites">
            {suites.map((s, i) => (
              <Link key={s.slug} href={`/rooms/${s.slug}`} className={`suite reveal${delay(i)}`}>
                <div className="suite-img">
                  <Photo img={s.image} sizes="(max-width:520px) 100vw, (max-width:1100px) 50vw, 25vw" />
                </div>
                <div className="suite-body">
                  <span className="num">{toRoman(i + 1)}.</span>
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
          <div className="split-media reveal">
            <Photo img={house.image} sizes="(max-width:820px) 100vw, 55vw" />
            {house.insetImage && (
              <div className="inset">
                <Photo img={house.insetImage} sizes="25vw" />
              </div>
            )}
          </div>
          <div>
            <div className="eyebrow reveal">{house.eyebrow}</div>
            <h2 className="reveal d1">
              <Rich text={house.heading} />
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
              <div className="eyebrow reveal">{experiencesSection.eyebrow}</div>
              <h2 className="reveal d1">
                <Rich text={experiencesSection.heading} />
              </h2>
            </div>
            <p className="reveal d2">{experiencesSection.body}</p>
          </div>
          <div className="exp-track">
            {experiences.map((e, i) => (
              <article key={e.title} className={`exp reveal${delay(i)}`}>
                <div className="exp-img">
                  {e.tag && <span className="tag" style={{ zIndex: 1 }}>{e.tag}</span>}
                  <Photo img={e.image} sizes="(max-width:820px) 80vw, 30vw" />
                </div>
                <h3>{e.title}</h3>
                <p>{e.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WELLNESS */}
      <section className="banner" id="wellness">
        <Parallax img={wellness.image} />
        <div className="banner-copy">
          <div className="eyebrow reveal">{wellness.eyebrow}</div>
          <h2 className="reveal d1">
            <Rich text={wellness.heading} />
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
          <div className="split-media reveal">
            <Photo img={dining.image} sizes="(max-width:820px) 100vw, 50vw" />
          </div>
          <div>
            <div className="eyebrow reveal">{dining.eyebrow}</div>
            <h2 className="reveal d1">
              <Rich text={dining.heading} />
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
                  <i>{String(i + 1).padStart(2, "0")}</i>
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
          <div className="wrap gallery">
            {gallery.slice(0, 5).map((g, i) => (
              <figure key={g.url} className={`g${i + 1} reveal${delay(i)}`}>
                <Photo img={g} sizes="(max-width:820px) 100vw, 40vw" />
              </figure>
            ))}
            {settings.instagram && (
              <figure className="g6 reveal">
                <a href={settings.instagram} target="_blank" rel="noopener" className="link-line">
                  More on Instagram ↗
                </a>
              </figure>
            )}
          </div>
        </section>
      )}

      {/* QUOTES */}
      {quotes.length > 0 && (
        <section className="quote pad">
          <div className="wrap">
            <div className="eyebrow">{home.testimonialsEyebrow}</div>
            <Quotes quotes={quotes} />
          </div>
        </section>
      )}

      {/* OUR PROPERTIES */}
      {properties.length > 0 && (
        <section className="properties pad" id="properties">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow reveal">{propertiesSection.eyebrow}</div>
                <h2 className="reveal d1">
                  <Rich text={propertiesSection.heading} />
                </h2>
              </div>
              <p className="reveal d2">{propertiesSection.body}</p>
            </div>
            <div className="property-grid">
              {properties.map((p, i) => (
                <a key={p.url} href={p.url} target="_blank" rel="noopener" className={`property reveal${delay(i)}`}>
                  <div className="property-img">
                    <Photo img={p.image} sizes="(max-width:820px) 100vw, 50vw" />
                  </div>
                  <div className="property-body">
                    {p.category && <span className="eyebrow">{p.category}</span>}
                    <h3>{p.name}</h3>
                    {p.location && <div className="meta">{p.location}</div>}
                    {p.description && <p>{p.description}</p>}
                    <div className="property-foot">
                      {p.priceFrom ? <span>From {formatIDR(p.priceFrom)} / night</span> : <span />}
                      <span className="link-line">Visit website ↗</span>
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
          <div className="eyebrow reveal">{newsletter.eyebrow}</div>
          <h2 className="reveal d1">
            <Rich text={newsletter.heading} />
          </h2>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}

function toRoman(n: number) {
  const r: [number, string][] = [[10, "x"], [9, "ix"], [5, "v"], [4, "iv"], [1, "i"]];
  let out = "";
  for (const [v, s] of r) {
    while (n >= v) {
      out += s;
      n -= v;
    }
  }
  return out;
}
