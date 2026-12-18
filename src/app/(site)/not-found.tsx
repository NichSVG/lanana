import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pad intro" style={{ paddingTop: "14rem" }}>
      <div className="wrap">
        <div className="eyebrow">404</div>
        <h2>
          This door leads <em>nowhere</em>.
        </h2>
        <p style={{ margin: "0 auto 2.4rem" }}>The page you were looking for has moved or no longer exists.</p>
        <Link href="/" className="btn">
          Return home
        </Link>
      </div>
    </section>
  );
}
