type HeaderProps = {
  cartCount: number;
  onCartOpen: () => void;
};

const navItems = [
  { label: 'Shop', href: '#products' },
  { label: 'Story', href: '#story' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export default function Header({ cartCount, onCartOpen }: HeaderProps) {
  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Snacks Yoo home">
          Snacks Yoo
        </a>
        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <button className="cart-button" type="button" onClick={onCartOpen} aria-label="Open cart">
          <span className="material-symbols-outlined" aria-hidden="true">
            shopping_cart
          </span>
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
      </nav>
    </header>
  );
}
