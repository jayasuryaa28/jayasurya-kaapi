import { Starburst } from './Starburst';

export function Navbar({ activePage, onNavigate, cartCount, onOpenCart, onOpenAccount, isSolid }) {
  return (
    <header className={`navbar ${isSolid ? 'navbar--solid' : 'navbar--light'}`}>
      <nav className="navbar__group" aria-label="Primary">
        <button
          type="button"
          className={`navbar__link ${activePage === 'shop' ? 'navbar__link--active' : ''}`}
          onClick={() => onNavigate('shop')}
        >
          Shop
        </button>
        <button
          type="button"
          className={`navbar__link ${activePage === 'teams' ? 'navbar__link--active' : ''}`}
          onClick={() => onNavigate('teams')}
        >
          For Teams
        </button>
      </nav>

      <button
        type="button"
        className="navbar__logo"
        onClick={() => onNavigate('home')}
        aria-label="JAYASURYA Home"
      >
        JAYASURYA
        <Starburst size={14} spin />
      </button>

      <div className="navbar__group navbar__group--right">
        <button type="button" className="navbar__link" onClick={onOpenAccount}>
          Account
        </button>
        <button type="button" className="navbar__link" onClick={onOpenCart}>
          Cart ({cartCount})
        </button>
      </div>
    </header>
  );
}
