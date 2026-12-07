import { useState } from 'react';
import { TESTIMONIALS } from '../data/products';

export function TeamsPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-shell">
      <section className="teams-hero">
        <div>
          <span className="eyebrow" style={{ color: 'var(--accent-gold)' }}>
            KAAPI FOR WORKPLACES · BENGALURU · MUMBAI · DELHI NCR · CHENNAI
          </span>
          <h1 className="teams-hero__title">
            CASES DELIVERED TO YOUR OFFICE, RECURRING, GST INVOICED.
          </h1>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: 'rgba(234,231,225,0.8)', maxWidth: 520 }}>
            Skip the watery office vending machine. Keep your studio, startup, co-working space, or
            fitness club stocked with chilled Chikmagalur cold brew + Brahmi.
          </p>
          <div
            style={{
              display: 'flex',
              gap: 24,
              marginTop: 28,
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--accent-gold)',
            }}
          >
            <span>• UP TO 25% BULK DISCOUNT</span>
            <span>• FREE COLD-CHAIN DELIVERY</span>
            <span>• GST TAX INVOICING</span>
          </div>
        </div>

        <div>
          <img
            src="/images/office-editorial.jpg"
            alt="Indian startup team collaborating with KAAPI"
            style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }}
          />
        </div>
      </section>

      <section className="teams-form-section">
        <div>
          <span className="eyebrow">REQUEST A CUSTOM QUOTE</span>
          <h2 className="serif-heading">Stock your office so everyone stays dialed.</h2>
          <p style={{ marginTop: 16, fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Tell us your team size and preferred cadence. Our B2B desk will reply within 24 hours
            with wholesale pricing and a complimentary tasting box for your founders.
          </p>
        </div>

        {submitted ? (
          <div
            style={{
              padding: 40,
              border: '1px solid var(--text-espresso)',
              background: '#FAF9F6',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <span className="eyebrow">REQUEST RECEIVED</span>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 32 }}>
              Vanakkam! Our Bengaluru B2B desk is on it.
            </h3>
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              We’ve logged your workplace inquiry and will send over your GST-ready quote shortly.
            </p>
          </div>
        ) : (
          <form className="teams-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="team-name">Your Name</label>
              <input id="team-name" type="text" required placeholder="Karthik Narayanan" />
            </div>
            <div className="field">
              <label htmlFor="team-email">Work Email</label>
              <input id="team-email" type="email" required placeholder="karthik@company.in" />
            </div>
            <div className="field">
              <label htmlFor="team-company">Company / Studio</label>
              <input id="team-company" type="text" required placeholder="Indiranagar Labs" />
            </div>
            <div className="field">
              <label htmlFor="team-city">City</label>
              <select id="team-city" defaultValue="Bengaluru">
                <option>Bengaluru</option>
                <option>Mumbai</option>
                <option>Chennai</option>
                <option>Hyderabad</option>
                <option>Delhi NCR</option>
                <option>Pune</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="team-size">Team Headcount</label>
              <select id="team-size" defaultValue="25-100">
                <option>1–25</option>
                <option>25–100</option>
                <option>100–500</option>
                <option>500+</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="team-cadence">Delivery Cadence</label>
              <select id="team-cadence" defaultValue="Monthly">
                <option>One-time Event</option>
                <option>Monthly</option>
                <option>Bi-Weekly</option>
                <option>Quarterly</option>
              </select>
            </div>
            <div className="field field--full">
              <button type="submit" className="btn-primary-full">
                Request Wholesale Quote
              </button>
            </div>
          </form>
        )}
      </section>

      <section className="products-section" style={{ borderTop: '1px solid var(--border-hairline)' }}>
        <span className="eyebrow">ALREADY DIALED IN</span>
        <div className="products-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: 24 }}>
          {TESTIMONIALS.map((t) => (
            <div key={t.id} style={{ padding: 24, border: '1px solid var(--border-hairline)' }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: 22, lineHeight: 1.25 }}>
                {t.quote}
              </p>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--text-muted)',
                }}
              >
                {t.name} · {t.role}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
