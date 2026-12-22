import { founders, site } from "@/content/site";
import { BookingLink, PhoneLink } from "./BookingLink";
import ContactForm from "./ContactForm";

export default function Book() {
  return (
    <section id="book" className="section book" aria-labelledby="book-title">
      <div className="shell">
        <div className="book-grid">
          <div>
            <h2 id="book-title" className="display book-title">
              Get in touch.
            </h2>
            <p className="book-lede">Ask about a product, or tell me what you need built.</p>
            {site.bookingUrl ? (
              <BookingLink placement="book-section">Book a call</BookingLink>
            ) : (
              <PhoneLink className="btn btn-primary" />
            )}
            <dl className="contact-lines">
              {founders.map((f) => (
                <div key={f.id}>
                  <dt className="mono muted">{f.name.split(" ")[0]}</dt>
                  <dd style={{ margin: 0 }}>
                    <a href={`mailto:${f.email}`}>{f.email}</a>
                  </dd>
                </div>
              ))}
              <div>
                <dt className="mono muted">Based in</dt>
                <dd style={{ margin: 0 }}>
                  {site.city}, {site.regionName}
                </dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
