import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { formatCurrency } from '../lib/storefront';

export default function Cart() {
  const {
    cartItems,
    subtotal,
    shipping,
    tax,
    total,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useShop();

  if (!cartItems.length) {
    return (
      <div className="flex-grow container mx-auto px-4 md:px-8 py-16 max-w-4xl">
        <div className="bg-surface-container-lowest rounded-[2rem] p-10 md:p-14 text-center shadow-[0_12px_32px_rgba(27,28,26,0.06)]">
          <span className="material-symbols-outlined text-6xl text-primary mb-6">shopping_bag</span>
          <h1 id="cart-title" className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight text-on-background mb-4">
            Your cart is empty
          </h1>
          <p className="font-body text-on-surface-variant text-lg mb-8">
            Add products from the collections page and your order summary will appear here.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-bold py-4 px-8 rounded-xl hover:shadow-[0_8px_24px_rgba(124,88,0,0.25)] transition-all duration-300"
          >
            Explore Collections
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-grow container mx-auto px-4 md:px-8 py-12 max-w-7xl">
      <h1 id="cart-title" className="font-headline text-5xl md:text-6xl font-extrabold tracking-tight text-on-background mb-2">Your Cart</h1>
      <p className="font-body text-on-surface-variant text-lg mb-8">Review your selected viscous luxe items.</p>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <div key={`${item.collectionId}-${item.id}`} className="flex flex-col sm:flex-row gap-6 p-6 bg-surface-container-lowest rounded-xl">
              <div className="w-full sm:w-32 h-32 flex-shrink-0 bg-surface-container rounded-lg overflow-hidden relative">
                <img alt={item.title} className="w-full h-full object-cover" src={item.img}/>
              </div>
              <div className="flex-grow flex flex-col justify-between">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="font-headline font-semibold text-xl text-on-surface">{item.title}</h3>
                    <p className="font-body text-on-surface-variant text-sm mt-1">{item.collectionTitle} • {item.desc}</p>
                  </div>
                  <button
                    aria-label={`Remove ${item.title}`}
                    className="text-outline hover:text-error transition-colors"
                    onClick={() => removeFromCart(item.collectionId, item.id)}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-xl">close</span>
                  </button>
                </div>
                <div className="flex justify-between items-end mt-4 sm:mt-0 gap-4">
                  <div className="flex items-center bg-surface-container rounded-full px-2 py-1">
                    <button
                      className="w-8 h-8 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
                      onClick={() => updateQuantity(item.collectionId, item.id, item.quantity - 1)}
                      type="button"
                    >
                      <span className="material-symbols-outlined text-sm">remove</span>
                    </button>
                    <span className="font-body font-medium text-on-surface w-6 text-center">{item.quantity}</span>
                    <button
                      className="w-8 h-8 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
                      onClick={() => updateQuantity(item.collectionId, item.id, item.quantity + 1)}
                      type="button"
                    >
                      <span className="material-symbols-outlined text-sm">add</span>
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="font-headline font-bold text-lg text-on-surface">{formatCurrency(item.lineTotal)}</p>
                    <p className="font-body text-sm text-on-surface-variant">{formatCurrency(item.unitPrice)} each</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-surface-container-low rounded-xl p-8 sticky top-32">
            <h2 className="font-headline font-bold text-2xl text-on-surface mb-6">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="font-body text-on-surface-variant">Subtotal</span>
                <span className="font-body font-medium text-on-surface">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-body text-on-surface-variant">Shipping</span>
                <span className="font-body font-medium text-on-surface">{shipping === 0 ? 'Complimentary' : formatCurrency(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-body text-on-surface-variant">Taxes</span>
                <span className="font-body font-medium text-on-surface">{formatCurrency(tax)}</span>
              </div>
            </div>
            <div className="border-t border-outline-variant/30 pt-6 mb-8">
              <div className="flex justify-between items-center">
                <span className="font-headline font-bold text-lg text-on-surface">Total</span>
                <span className="font-headline font-extrabold text-3xl text-primary">{formatCurrency(total)}</span>
              </div>
              <p className="font-body text-xs text-on-surface-variant mt-2 text-right">Guest checkout enabled</p>
            </div>
            <div className="space-y-4">
              <Link to="/checkout" className="block text-center w-full bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-bold py-4 px-6 rounded-xl hover:shadow-[0_8px_24px_rgba(124,88,0,0.25)] transition-all duration-300">
                Proceed to Checkout
              </Link>
              <Link to="/products" className="block text-center w-full bg-transparent border border-outline/30 text-primary font-headline font-semibold py-4 px-6 rounded-xl hover:bg-primary/5 transition-colors duration-300">
                Continue Shopping
              </Link>
              <button
                className="block text-center w-full text-on-surface-variant font-body font-medium py-2 hover:text-primary transition-colors"
                onClick={clearCart}
                type="button"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
