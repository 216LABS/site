export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell">
        <h1 id="hero-title" className="hero-title">
          We build <span className="hl">our own</span> products.
        </h1>
        <p className="hero-lede">
          216LABS is a small software shop in Lakewood, Ohio. This is what we make and run. We also{" "}
          <a href="#consulting">build AI tools for other businesses</a>.
        </p>
      </div>
    </section>
  );
}
