import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { ShopPage } from './components/ShopPage';
import { TeamsPage } from './components/TeamsPage';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { Starburst } from './components/Starburst';

export default function App() {
  const [page, setPage] = useState('home');
  const [transitioning, setTransitioning] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState('home');
  const [transitionLabel, setTransitionLabel] = useState('JAYASURYA');
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleNavigate = (target) => {
    if (target === page || transitioning) return;
    const labels = {
      home: 'HOME · CHIKMAGALUR',
      shop: 'THE BREW SHOP · ALL CASES',
      teams: 'FOR TEAMS · WORKPLACES',
    };
    setTransitionTarget(target);
    setTransitionLabel(labels[target] || 'JAYASURYA');
    setTransitioning(true);

    setTimeout(() => {
      setPage(target);
      window.scrollTo(0, 0);
    }, 380);

    setTimeout(() => {
      setTransitioning(false);
    }, 920);
  };

  const handleAddToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.price === product.price);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.price === product.price
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }
      return [...prev, { ...product, qty }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCartItems((prev) => prev.map((item) => (item.id === id ? { ...item, qty: nextQty } : item)));
    }
  };

  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <Navbar
        activePage={page}
        onNavigate={handleNavigate}
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => showToast('KAAPI. Member Portal — UPI & Subscription management coming soon.')}
        isSolid={scrolled || page !== 'home'}
      />

      {transitioning && transitionTarget === 'shop' && (
        <div className="page-shutter" aria-hidden="true">
          <div className="page-shutter__half--left" />
          <div className="page-shutter__half--right" />
          <div className="page-shutter__center">
            <Starburst size={42} spin />
            <div className="page-curtain__word">JAYASURYA</div>
            <div className="page-curtain__sub">{transitionLabel}</div>
          </div>
        </div>
      )}

      {transitioning && transitionTarget !== 'shop' && (
        <div className={`page-curtain page-curtain--${transitionTarget}`} aria-hidden="true">
          <Starburst size={42} spin />
          <div className="page-curtain__word">JAYASURYA</div>
          <div className="page-curtain__sub">{transitionLabel}</div>
        </div>
      )}

      <div key={page} className={`page-view-enter--${page}`}>
        {page === 'home' && (
          <LandingPage
            onAddToCart={handleAddToCart}
            onSelectProduct={setSelectedProduct}
            onNavigate={handleNavigate}
          />
        )}
        {page === 'shop' && (
          <ShopPage onAddToCart={handleAddToCart} onSelectProduct={setSelectedProduct} />
        )}
        {page === 'teams' && <TeamsPage />}
      </div>

      <Footer onNavigate={handleNavigate} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onGoToShop={() => handleNavigate('shop')}
        onCheckout={() => {
          setCartOpen(false);
          setCartItems([]);
          showToast('Order placed! Chilled Chikmagalur brew dispatching from Bengaluru.');
        }}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 140,
            background: 'var(--bg-espresso)',
            color: '#FFFFFF',
            padding: '12px 22px',
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 14px 36px rgba(0,0,0,0.28)',
          }}
        >
          {toast}
        </div>
      )}
    </>
  );
}
