import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import { FAQS, INGREDIENTS_LIST, PRODUCTS, formatINR } from '../data/products';
import { Starburst } from './Starburst';

export function LandingPage({ onAddToCart, onSelectProduct, onNavigate }) {
  const flavors = PRODUCTS.slice(0, 3);
  const varietyPack = PRODUCTS[3];

  const [activeFlavorIdx, setActiveFlavorIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [showPromoDock, setShowPromoDock] = useState(true);
  const [promoEmail, setPromoEmail] = useState('');
  const [promoSaved, setPromoSaved] = useState(false);
  const [dockVisible, setDockVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroScroll, setHeroScroll] = useState(0);
  const heroVideoRef = useRef(null);
  const pourVideoRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setDockVisible(y < 900);
      setHeroScroll(Math.min(y, 700));
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    [heroVideoRef.current, pourVideoRef.current].forEach((vid) => {
      if (vid) {
        vid.muted = true;
        vid.play().catch(() => {});
      }
    });
  }, []);

  const activeFlavor = flavors[activeFlavorIdx];

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    if (!promoEmail.trim()) return;
    setPromoSaved(true);
    setTimeout(() => setShowPromoDock(false), 1800);
  };

  return (
    <main>
      {/* SCROLL PROGRESS LINE */}
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress__fill" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* 1. HERO TOP (Warm Stone) */}
      <section className="hero-wrapper">
        <div className="hero-top">
          <div className="hero-top__kicker">
            <Starburst size={14} spin />
            <span>JAYASURYA · CHIKMAGALUR SINGLE-ESTATE · 355 ML</span>
          </div>

          <h1
            className="hero-top__headline"
            style={{
              transform: `translateY(${heroScroll * -0.14}px)`,
              opacity: Math.max(0.25, 1 - heroScroll / 650),
            }}
          >
            JAYASURYA
            <br />
            FILTER KAAPI.
          </h1>

          <div className="hero-top__subrow">
            <p className="hero-top__editorial">
              Real South Indian filter cold brew, engineered with Brahmi &amp; Ashwagandha for calm, razor-sharp focus.
            </p>

            <div
              className="hero-top__can-stage"
              onClick={() => onSelectProduct(activeFlavor)}
              style={{
                cursor: 'pointer',
                transform: `translateY(${heroScroll * -0.06}px) scale(${1 + heroScroll * 0.00022})`,
              }}
              title="Click to inspect brew"
            >
              <video
                ref={heroVideoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="cutout-media"
              >
                <source src="/media/copper-biscuit.webm?v=3" type="video/webm" />
              </video>
            </div>

            <div className="hero-top__specs">
              <div>200MG NATURAL CAFFEINE</div>
              <div>250MG BRAHMI NOOTROPIC</div>
              <div>150MG KSM-66 ASHWAGANDHA</div>
              <div>ZERO REFINED SUGAR</div>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING BOTTOM DOCK */}
      {dockVisible && (
        <div className="hero-dock">
        {showPromoDock ? (
          <form className="dock-promo" onSubmit={handlePromoSubmit}>
            <span className="dock-promo__text">
              {promoSaved ? 'Code KAAPI10 unlocked!' : 'Join KAAPI. for 10% off your first case'}
            </span>
            {!promoSaved && (
              <>
                <input
                  type="email"
                  required
                  placeholder="YOUR EMAIL ADDRESS"
                  className="dock-promo__input"
                  value={promoEmail}
                  onChange={(e) => setPromoEmail(e.target.value)}
                />
                <button type="submit" className="dock-promo__btn">
                  Submit
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setShowPromoDock(false)}
              style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 4 }}
              aria-label="Close promo"
            >
              ✕
            </button>
          </form>
        ) : (
          <div />
        )}

        <div className="dock-quickbuy">
          <img src={varietyPack.image} alt={varietyPack.name} className="dock-quickbuy__thumb" />
          <div className="dock-quickbuy__meta">
            <span className="dock-quickbuy__title">{varietyPack.shortName}</span>
            <span className="dock-quickbuy__sub">
              {varietyPack.subtitle} · {formatINR(varietyPack.price)}
            </span>
          </div>
          <button
            type="button"
            className="dock-quickbuy__cta"
            onClick={() => onAddToCart(varietyPack, 1)}
          >
            Buy Now
          </button>
        </div>
      </div>
      )}

      {/* 2. COLOR-SHIFTING FLAVOR SHOWCASE */}
      <section
        className="flavor-showcase reveal-unfold"
        data-reveal
        style={{ backgroundColor: activeFlavor.themeColor }}
      >
        <div className="flavor-showcase__top">
          <span className="flavor-showcase__eyebrow">
            {activeFlavor.origin} · {activeFlavor.adaptogens}
          </span>
          <span className="flavor-showcase__eyebrow">{activeFlavor.nootropic}</span>
        </div>

        <div className="flavor-showcase__main">
          <div>
            <h2 className="flavor-showcase__title">{activeFlavor.name}</h2>
          </div>

          <div
            className="flavor-showcase__can-wrap"
            onClick={() => onSelectProduct(activeFlavor)}
            style={{ cursor: 'pointer' }}
          >
            <img
              src={activeFlavor.image}
              alt={activeFlavor.name}
              className="flavor-showcase__can"
            />
          </div>

          <div className="flavor-showcase__right">
            <p className="flavor-showcase__desc">{activeFlavor.description}</p>
            <div className="flavor-showcase__callout">
              <div>{activeFlavor.subtitle} · {activeFlavor.volume} per can</div>
              <div>{formatINR(activeFlavor.price)} (incl. GST)</div>
            </div>
            <button
              type="button"
              className="btn-outline-light"
              onClick={() => onAddToCart(activeFlavor, 1)}
            >
              Add 12-Pack · {formatINR(activeFlavor.price)}
            </button>
          </div>
        </div>

        <div className="flavor-showcase__bottom">
          <div className="flavor-switcher" role="tablist" aria-label="Select flavor">
            {flavors.map((flav, idx) => (
              <button
                key={flav.id}
                type="button"
                role="tab"
                aria-selected={idx === activeFlavorIdx}
                className={`flavor-switcher__btn ${
                  idx === activeFlavorIdx ? 'flavor-switcher__btn--active' : ''
                }`}
                onClick={() => setActiveFlavorIdx(idx)}
              >
                <img src={flav.image} alt="" className="flavor-switcher__thumb" />
                <span>{flav.shortName}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn-outline-light"
            onClick={() => onSelectProduct(activeFlavor)}
          >
            View Nutrition &amp; Specs
          </button>
        </div>
      </section>

      {/* 3. PRODUCTS CAROUSEL */}
      <section className="products-section">
        <div className="products-section__header">
          <div>
            <span className="eyebrow">3 SIGNATURE BREWS + VARIETY</span>
            <h2 className="serif-heading">
              Small-batch Indian cold brew delivered monthly. Your desk, fully dialed.
            </h2>
          </div>

          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-btn"
              aria-label="Previous flavor"
              onClick={() =>
                setActiveFlavorIdx((prev) => (prev - 1 + flavors.length) % flavors.length)
              }
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="carousel-btn"
              aria-label="Next flavor"
              onClick={() => setActiveFlavorIdx((prev) => (prev + 1) % flavors.length)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="products-grid">
          {PRODUCTS.map((product, idx) => (
            <article
              key={product.id}
              className="product-card reveal-card"
              data-reveal
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              {product.badge && <span className="product-card__badge">{product.badge}</span>}
              <div
                className="product-card__img-wrap"
                onClick={() => onSelectProduct(product)}
                style={{ cursor: 'pointer' }}
              >
                <img src={product.image} alt={product.name} className="product-card__img" />
              </div>

              <div className="product-card__body">
                <div>
                  <div className="product-card__top">
                    <h3
                      className="product-card__title"
                      onClick={() => onSelectProduct(product)}
                      style={{ cursor: 'pointer' }}
                    >
                      {product.name}
                    </h3>
                    <span className="product-card__vol">{product.volume}</span>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6, lineHeight: 1.45 }}>
                    {product.origin}
                  </p>
                </div>

                <div className="product-card__actions">
                  <span className="product-card__price">{formatINR(product.price)}</span>
                  <button
                    type="button"
                    className="product-card__add"
                    onClick={() => onAddToCart(product, 1)}
                  >
                    Add Case
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. DARK ESPRESSO FUNCTIONAL INGREDIENTS */}
      <section className="ingredients-section">
        <div className="ingredients-section__media pour-tilt-frame reveal-slide-left" data-reveal>
          <video
            ref={pourVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="cutout-media cutout-media--pour"
          >
            <source src="/media/copper-pour.webm?v=4" type="video/webm" />
          </video>
          <Starburst size={46} color="#FFFFFF" spin className="ingredients-section__star" />
        </div>

        <div className="ingredients-section__content">
          <span className="eyebrow" style={{ color: 'rgba(234,231,225,0.6)' }}>
            AYURVEDA MEETS SPECIALTY DECOCTION
          </span>
          <h2 className="ingredients-section__title">
            Functional Ingredients.
            <br />
            Real Performance.
          </h2>

          <div>
            {INGREDIENTS_LIST.map((item, idx) => (
              <div
                key={item.title}
                className="ingredient-row reveal-slide-right"
                data-reveal
                style={{ transitionDelay: `${idx * 90}ms` }}
              >
                <h3 className="ingredient-row__title">{item.title}</h3>
                <p className="ingredient-row__desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ ACCORDION */}
      <section className="faq-section" id="faq">
        <div className="faq-section__grid">
          <div>
            <span className="eyebrow">EVERYTHING YOU NEED TO KNOW</span>
            <h2 className="faq-section__title">
              SOME
              <br />
              ANSWERS
            </h2>
            <p style={{ marginTop: 20, fontSize: 14, color: 'var(--text-muted)', maxWidth: 280 }}>
              Need custom office drops for your Bengaluru, Mumbai, or Chennai team?{' '}
              <button
                type="button"
                onClick={() => onNavigate('teams')}
                style={{ textDecoration: 'underline', fontWeight: 700, color: 'var(--text-espresso)' }}
              >
                Explore For Teams →
              </button>
            </p>
          </div>

          <div>
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="faq-item reveal-slide-right"
                  data-reveal
                  style={{ transitionDelay: `${idx * 65}ms` }}
                >
                  <button
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  >
                    <span className="faq-item__q">{item.q}</span>
                    <span className="faq-item__icon">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  {isOpen && <p className="faq-item__a">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
