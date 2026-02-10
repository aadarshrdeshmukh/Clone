
import React from 'react';
import './Header.css';
import { ShoppingCart, ChevronDown } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <img
            src="https://www.ledger.com/wp-content/themes/ledger-v2/public/images/ledger-logo-long.svg"
            alt="Ledger"
            className="logo-img"
          />
        </div>
      </div>

      <nav className="header-center">
        <a href="#" className="nav-link">Products</a>
        <a href="#" className="nav-link">Apps and Services</a>
        <a href="#" className="nav-link">Learn</a>
        <a href="#" className="nav-link">For Business</a>
        <a href="#" className="nav-link">For Developers</a>
        <a href="#" className="nav-link">Support</a>
      </nav>

      <div className="header-right">
        <div className="lang-selector">
          <span>EN</span>
          <ChevronDown size={16} strokeWidth={2.5} />
        </div>
        <div className="cart-icon">
          <ShoppingCart size={20} strokeWidth={2} />
        </div>
      </div>
    </header>
  );
};

export default Header;
