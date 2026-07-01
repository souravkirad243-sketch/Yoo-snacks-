import { useMemo, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import Story from './components/Story';
import HowItWorks from './components/HowItWorks';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { products, type Product } from './data';

export type CartLine = Product & { quantity: number };

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);

  const totalItems = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );

  const addToCart = (product: Product, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (!existing) {
        return [...current, { ...product, quantity }];
      }
      return current.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item,
      );
    });
    setCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((current) =>
      current
        .map((item) => ({ ...item, quantity: Math.max(0, item.quantity + delta) }))
        .filter((item) => item.quantity > 0),
    );
  };

  return (
    <>
      <Header cartCount={totalItems} onCartOpen={() => setCartOpen(true)} />
      <main>
        <Hero onShopClick={() => document.getElementById('products')?.scrollIntoView()} />
        <Products products={products} onAddToCart={addToCart} />
        <Story />
        <HowItWorks />
        <Reviews />
        <FAQ />
      </main>
      <Footer />
      <CartDrawer
        cart={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onQuantityChange={updateQuantity}
      />
    </>
  );
}
