import { useState } from 'react';
import { PRODUCTS, formatINR } from '../data/products';

export function ShopPage({ onAddToCart, onSelectProduct }) {
  const [featured, setFeatured] = useState(PRODUCTS[0]);

  return (
    <div className="page-shell">
      <section
        className="flavor-showcase"
        style={{ backgroundColor: featured.themeColor, minHeight: '78vh' }}
      >
        <div className="flavor-showcase__top">
          <span className="flavor-showcase__eyebrow">PAN-INDIA EXPRESS SHIPPING · FREE OVER ₹3,500</span>
          <span className="flavor-showcase__eyebrow">12-PACKS · 355 ML CANS</span>
        </div>

        <div className="flavor-showcase__main">
          <div>
            <h1 className="flavor-showcase__title">{featured.name}</h1>
          </div>

          <div
            className="flavor-showcase__can-wrap"
            onClick={() => onSelectProduct(featured)}
            style={{ cursor: 'pointer' }}
          >
            <img src={featured.image} alt={featured.name} className="flavor-showcase__can" />
          </div>

          <div className="flavor-showcase__right">
            <p className="flavor-showcase__desc">{featured.description}</p>
            <div className="flavor-showcase__callout">
              <div>{featured.origin}</div>
              <div>{formatINR(featured.price)} · 12 Pack</div>
            </div>
            <button
              type="button"
              className="btn-outline-light"
              onClick={() => onAddToCart(featured, 1)}
            >
              Add to Bag · {formatINR(featured.price)}
            </button>
          </div>
        </div>

        <div className="flavor-showcase__bottom">
          <div className="flavor-switcher">
            {PRODUCTS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`flavor-switcher__btn ${
                  featured.id === p.id ? 'flavor-switcher__btn--active' : ''
                }`}
                onClick={() => setFeatured(p)}
              >
                <img src={p.image} alt="" className="flavor-switcher__thumb" />
                <span>{p.shortName}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="products-section__header">
          <div>
            <span className="eyebrow">ALL CASES</span>
            <h2 className="serif-heading">Stock your fridge with Chikmagalur’s finest.</h2>
          </div>
        </div>

        <div className="products-grid">
          {PRODUCTS.map((product) => (
            <article key={product.id} className="product-card">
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
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6 }}>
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
    </div>
  );
}
