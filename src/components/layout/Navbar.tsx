import { Link, useLocation } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';

export function Navbar() {
  const location = useLocation();
  const { cartCount } = useShop();
  const isActive = (path: string) => location.pathname === path;

  // Custom NavLink component for animated underlines
  const NavLink = ({ to, children }: { to: string, children: React.ReactNode }) => {
    const active = isActive(to);
    return (
      <Link 
        to={to} 
        className={`relative group font-body text-sm uppercase tracking-widest font-semibold transition-colors duration-300 py-2 whitespace-nowrap ${
          active ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
        }`}
      >
        {children}
        <span 
          className={`absolute bottom-0 h-[2px] bg-gradient-to-r from-primary to-amber-400 transition-all duration-300 ease-out ${
            active ? 'w-full left-0 opacity-100' : 'w-0 left-1/2 group-hover:w-full group-hover:left-0 opacity-0 group-hover:opacity-100'
          }`}
        ></span>
      </Link>
    );
  };

  return (
    <nav className="bg-surface/85 backdrop-blur-3xl sticky top-0 z-50 transition-all duration-500 border-b border-primary/10 shadow-[0_4px_32px_rgba(0,0,0,0.02)]">
      <div className="flex justify-between items-center w-full px-6 md:px-12 py-2 max-w-screen-2xl mx-auto">
        
        {/* Left: Logo */}
        <div className="flex-1">
          <Link className="inline-block hover:opacity-80 transition-opacity duration-300" to="/">
            <h1 className="text-xl md:text-2xl font-extrabold uppercase tracking-[0.25em] font-headline bg-gradient-to-r from-primary via-amber-600 to-primary bg-clip-text text-transparent drop-shadow-sm">
              Honeyton
            </h1>
          </Link>
        </div>

        {/* Center: Navigation Links */}
        <div className="hidden lg:flex items-center justify-center gap-10 flex-1">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Collections</NavLink>
          <NavLink to="/contact-us">Contact Us</NavLink>
          <NavLink to="/about">About Us</NavLink>
        </div>

        {/* Right: Util Icons */}
        <div className="flex items-center justify-end gap-3 md:gap-5 flex-1">
          {/* Language Selector */}
          <button aria-label="language selector" className="hidden sm:flex items-center gap-2 group hover:gap-3 transition-all duration-300 pr-2 border-r border-outline-variant/30">
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant group-hover:text-primary transition-colors">language</span>
            <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest font-body">
              <span className="text-primary drop-shadow-sm">EN</span>
              <span className="text-on-surface-variant group-hover:text-primary transition-colors">عربي</span>
            </div>
          </button>
          
          <Link to="/cart" aria-label="shopping_bag" className="relative p-2 rounded-full hover:bg-primary/5 transition-colors group">
            <span className="material-symbols-outlined text-on-surface group-hover:text-primary transition-colors">local_mall</span>
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-primary text-on-primary text-[10px] font-bold flex items-center justify-center border border-surface shadow-sm">
                {cartCount}
              </span>
            )}
          </Link>
          
          <Link to="/account" aria-label="account" className="p-2 rounded-full hover:bg-primary/5 transition-colors group">
            <span className="material-symbols-outlined text-on-surface group-hover:text-primary transition-colors">person</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
