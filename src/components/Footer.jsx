import { useState } from 'react';
import { Starburst } from './Starburst';

export function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer__newsletter">
        <h2 className="footer__news-title">Subscribe and save 15%</h2>
        <p className="footer__news-sub">
          New estate harvests, monsoon-limited releases, and restock alerts.
        </p>

        <form className="footer__news-form" onSubmit={handleSubmit}>
          <input
            type="email"
            required
            placeholder={subscribed ? 'THANK YOU — CHECK YOUR INBOX' : 'YOUR EMAIL ADDRESS'}
            className="footer__news-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" className="footer__news-btn">
            {subscribed ? 'Joined' : 'Submit'}
          </button>
        </form>
      </div>

      <div className="footer__cols">
        <div>
          <h3 className="footer__col-title">Shop</h3>
          <ul className="footer__links">
            <li>
              <button type="button" className="footer__link" onClick={() => onNavigate('shop')}>
                All Brews
              </button>
            </li>
            <li>
              <button type="button" className="footer__link" onClick={() => onNavigate('shop')}>
                Dabara Variety Pack
              </button>
            </li>
            <li>
              <button type="button" className="footer__link" onClick={() => onNavigate('teams')}>
                For Teams &amp; Offices
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer__col-title">Company</h3>
          <ul className="footer__links">
            <li>
              <button type="button" className="footer__link" onClick={() => onNavigate('home')}>
                Chikmagalur Estates
              </button>
            </li>
            <li>
              <a href="#faq" className="footer__link" style={{ textDecoration: 'none' }}>
                FAQ &amp; Delivery
              </a>
            </li>
            <li>
              <a href="mailto:hello@jayasuryakaapi.in" className="footer__link" style={{ textDecoration: 'none' }}>
                hello@jayasuryakaapi.in
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer__col-title">Stay in touch</h3>
          <ul className="footer__links">
            <li>
              <a href="#instagram" className="footer__link" style={{ textDecoration: 'none' }}>
                Instagram
              </a>
            </li>
            <li>
              <a href="#youtube" className="footer__link" style={{ textDecoration: 'none' }}>
                YouTube
              </a>
            </li>
            <li>
              <a href="#linkedin" className="footer__link" style={{ textDecoration: 'none' }}>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__wordmark-wrap">
        <Starburst size={56} className="footer__starburst" spin />
        <div className="footer__wordmark">JAYASURYA.</div>
      </div>

      <div className="footer__meta">
        <span>© 2026 JAYASURYA KAAPI. Crafted by Jayasurya in Bengaluru.</span>
        <span>100% Single-Estate Arabica · FSSAI Certified</span>
      </div>
    </footer>
  );
}
