import { useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { formatINR } from '../data/products';

export function ProductModal({ product, onClose, onAddToCart }) {
  const [qty, setQty] = useState(1);
  const [subscribe, setSubscribe] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(null);

  if (!product) return null;

  const finalUnitPrice = subscribe ? Math.round(product.price * 0.85) : product.price;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={product.name}>
      <div className="pdp-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="pdp-modal__close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="pdp-modal__media" style={{ backgroundColor: product.themeColor }}>
          <img src={product.image} alt={product.name} />
        </div>

        <div className="pdp-modal__info">
          <div>
            <span className="eyebrow" style={{ marginBottom: 4 }}>
              {product.subtitle} · {product.volume} PER CAN
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 32, textTransform: 'uppercase' }}>
              {product.name}
            </h2>
          </div>

          <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-muted)' }}>
            {product.description}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {product.notes.map((note) => (
              <span
                key={note}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  padding: '5px 10px',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                {note}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
            <label
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: 12,
                border: `1.5px solid ${!subscribe ? 'var(--text-espresso)' : 'var(--border-hairline)'}`,
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              <span>
                <input
                  type="radio"
                  name="purchase-type"
                  checked={!subscribe}
                  onChange={() => setSubscribe(false)}
                  style={{ marginRight: 8 }}
                />
                One-time purchase
              </span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>{formatINR(product.price)}</span>
            </label>

            <label
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: 12,
                border: `1.5px solid ${subscribe ? 'var(--text-espresso)' : 'var(--border-hairline)'}`,
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 600,
                background: subscribe ? '#FAF8F5' : 'transparent',
              }}
            >
              <span>
                <input
                  type="radio"
                  name="purchase-type"
                  checked={subscribe}
                  onChange={() => setSubscribe(true)}
                  style={{ marginRight: 8 }}
                />
                Subscribe &amp; Save 15% (Monthly)
              </span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>
                {formatINR(Math.round(product.price * 0.85))}
              </span>
            </label>
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div className="cart-item__qty" style={{ marginTop: 0 }}>
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                −
              </button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty((q) => q + 1)}>
                +
              </button>
            </div>

            <button
              type="button"
              className="btn-primary-full"
              onClick={() => {
                onAddToCart({ ...product, price: finalUnitPrice }, qty);
                onClose();
              }}
            >
              Add to Bag · {formatINR(finalUnitPrice * qty)}
            </button>
          </div>

          <div>
            <button
              type="button"
              className="pdp-drawer-btn"
              onClick={() => setOpenDrawer(openDrawer === 'nutrition' ? null : 'nutrition')}
            >
              <span>Nutrition Facts</span>
              {openDrawer === 'nutrition' ? <Minus size={14} /> : <Plus size={14} />}
            </button>
            {openDrawer === 'nutrition' && (
              <div
                style={{
                  paddingBottom: 14,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  lineHeight: 1.8,
                  color: 'var(--text-muted)',
                }}
              >
                <div>Serving: {product.nutrition.servingSize}</div>
                <div>Energy: {product.nutrition.calories}</div>
                <div>Carbs / Sugar: {product.nutrition.totalCarb} / {product.nutrition.sugars}</div>
                <div>Active Stack: {product.nutrition.caffeine} · {product.nutrition.brahmi} · {product.nutrition.ashwagandha}</div>
              </div>
            )}

            <button
              type="button"
              className="pdp-drawer-btn"
              onClick={() => setOpenDrawer(openDrawer === 'ingredients' ? null : 'ingredients')}
            >
              <span>Ingredients &amp; Origin</span>
              {openDrawer === 'ingredients' ? <Minus size={14} /> : <Plus size={14} />}
            </button>
            {openDrawer === 'ingredients' && (
              <p style={{ paddingBottom: 14, fontSize: 12, lineHeight: 1.6, color: 'var(--text-muted)' }}>
                {product.ingredients}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
