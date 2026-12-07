import { X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, formatINR } from '../data/products';

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onGoToShop,
  onCheckout,
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Shopping Cart">
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer__header">
          <span className="drawer__title">Your Brew Bag ({items.reduce((s, i) => s + i.qty, 0)})</span>
          <button type="button" onClick={onClose} aria-label="Close Cart">
            <X size={20} />
          </button>
        </div>

        <div className="drawer__shipping">
          {remaining === 0 ? (
            <strong>You’ve unlocked FREE pan-India priority shipping!</strong>
          ) : (
            <span>
              You are only <strong>{formatINR(remaining)}</strong> away from free shipping.
            </span>
          )}
          <div className="drawer__progress-track">
            <div className="drawer__progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="drawer__body">
          {items.length === 0 ? (
            <div className="drawer__empty">
              <p className="drawer__empty-title">
                Looks like your kaapi tank is empty. Time to load up and get dialed.
              </p>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                18-hour Chikmagalur cold brew infused with 250mg Brahmi & Ashwagandha.
              </p>
              <button
                type="button"
                className="btn-primary-full"
                onClick={() => {
                  onClose();
                  onGoToShop();
                }}
              >
                Go to Shop
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item__img" />
                <div>
                  <div className="cart-item__row">
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
                        {item.subtitle} · {item.volume}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      style={{ fontSize: 11, color: 'var(--text-muted)', textDecoration: 'underline' }}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="cart-item__row" style={{ alignItems: 'center', marginTop: 8 }}>
                    <div className="cart-item__qty">
                      <button type="button" onClick={() => onUpdateQty(item.id, item.qty - 1)} aria-label="Decrease">
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => onUpdateQty(item.id, item.qty + 1)} aria-label="Increase">
                        +
                      </button>
                    </div>
                    <strong style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                      {formatINR(item.price * item.qty)}
                    </strong>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer__footer">
            <div className="drawer__total">
              <span>Subtotal (incl. GST)</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>{formatINR(subtotal)}</span>
            </div>
            <button type="button" className="btn-primary-full" onClick={onCheckout}>
              Proceed to Checkout · {formatINR(subtotal)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
