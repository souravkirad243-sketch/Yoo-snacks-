import type { CartLine } from '../App';

type CartDrawerProps = {
  cart: CartLine[];
  open: boolean;
  onClose: () => void;
  onQuantityChange: (id: string, delta: number) => void;
};

export default function CartDrawer({ cart, open, onClose, onQuantityChange }: CartDrawerProps) {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const freeShippingTarget = 250;
  const progress = Math.min(100, (subtotal / freeShippingTarget) * 100);
  const remaining = Math.max(0, freeShippingTarget - subtotal);

  return (
    <>
      <div className={`cart-overlay ${open ? 'visible' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside className={`cart-drawer ${open ? 'open' : ''}`} aria-label="Shopping cart" aria-hidden={!open}>
        <div className="drawer-header">
          <div>
            <h2>Your Basket</h2>
            <p>Freshly packed & ready to ship</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close cart">
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <span className="material-symbols-outlined" aria-hidden="true">
                shopping_bag
              </span>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-line" key={item.id}>
                <img src={item.image} alt="" />
                <div>
                  <h3>{item.name}</h3>
                  <p>₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                  <div className="quantity-control">
                    <button type="button" onClick={() => onQuantityChange(item.id, -1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => onQuantityChange(item.id, 1)}>
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="drawer-footer">
          <div className="shipping-row">
            <span>
              {remaining > 0 ? `Add ₹${remaining.toLocaleString('en-IN')} more for FREE shipping` : 'Free shipping unlocked'}
            </span>
            <span>₹{subtotal.toLocaleString('en-IN')}/₹250</span>
          </div>
          <div className="progress">
            <span style={{ width: `${progress}%` }} />
          </div>
          <button className="btn checkout-button" type="button">
            Checkout Now
          </button>
        </div>
      </aside>
    </>
  );
}
