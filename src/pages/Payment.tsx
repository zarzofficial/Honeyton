import { useMemo, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useShop, type CheckoutMode } from '../context/ShopContext';
import { readAccountSession, writeAccountSession } from '../lib/accountSession';
import { formatCurrency, getPaymentMethodLabel } from '../lib/storefront';

interface PaymentLocationState {
  checkoutUserMode?: CheckoutMode;
}

export default function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showChoiceModal, setShowChoiceModal] = useState(false);
  const {
    cartItems,
    subtotal,
    shipping,
    tax,
    total,
    checkoutDetails,
    paymentMethod,
    setPaymentMethod,
    placeOrder,
  } = useShop();

  const accountSession = readAccountSession();
  const hasRealAccountSession =
    accountSession.isLoggedIn && !accountSession.isGuest;
  const locationState = (location.state as PaymentLocationState | null) ?? null;

  const hasCheckoutDetails = Boolean(
    checkoutDetails.fullName &&
      checkoutDetails.whatsappNumber &&
      checkoutDetails.city &&
      checkoutDetails.areaName &&
      checkoutDetails.otherDetails,
  );

  if (!cartItems.length) {
    return <Navigate replace to="/cart" />;
  }

  if (!hasCheckoutDetails) {
    return <Navigate replace to="/checkout" />;
  }

  const handleFinalizeOrder = (checkoutMode: CheckoutMode) => {
    setShowChoiceModal(false);
    setIsSubmitting(true);

    window.setTimeout(() => {
      const order = placeOrder(checkoutMode);

      if (!order) {
        setIsSubmitting(false);
        navigate('/checkout');
        return;
      }

      writeAccountSession({
        isLoggedIn: true,
        isGuest: checkoutMode === 'guest',
      });

      const isCashOrder = order.paymentMethod === 'cash-on-delivery';

      navigate('/checkout/payment/order-confirmed', {
        replace: true,
        state: { cashNotice: isCashOrder },
      });
    }, 900);
  };

  const handlePrimaryChoice = () => {
    if (hasRealAccountSession) {
      handleFinalizeOrder('account');
      return;
    }

    setShowChoiceModal(false);
    navigate('/account', {
      state: { returnTo: '/checkout/payment', intent: 'checkout' },
    });
  };

  const selectionNotice = useMemo(() => {
    if (locationState?.checkoutUserMode === 'account') {
      return 'Your account is ready. This order will sync directly to My Orders.';
    }

    if (locationState?.checkoutUserMode === 'guest') {
      return 'Guest checkout is active. You can still complete the order without logging in.';
    }

    return null;
  }, [locationState?.checkoutUserMode]);

  const paymentOptions = [
    {
      id: 'apple-pay',
      icon: 'account_balance_wallet',
      title: 'Apple Pay',
      description: 'Fast confirmation using your Apple wallet.',
    },
    {
      id: 'google-pay',
      icon: 'account_balance_wallet',
      title: 'Google Pay',
      description: 'Use your saved Google Pay details securely.',
    },
    {
      id: 'cash-on-delivery',
      icon: 'payments',
      title: 'Cash on Delivery',
      description: 'Pay with cash when your order arrives.',
    },
  ] as const;

  return (
    <>
      <div className="flex-grow w-full max-w-screen-xl mx-auto px-6 md:px-12 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
        <div className="lg:col-span-7 flex flex-col gap-12">
          <section>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-outline-variant/30 px-4 py-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
              <span>Checkout</span>
              <span>/</span>
              <span className="text-primary">Payment</span>
            </div>
            <h1 className="font-headline text-5xl font-bold tracking-tight text-on-background mb-8">Secure Checkout</h1>

            {selectionNotice && (
              <div className="mb-8 rounded-2xl border border-primary/20 bg-primary/5 px-5 py-4 font-body text-on-surface">
                {selectionNotice}
              </div>
            )}

            <div className="space-y-6">
              <h2 className="font-headline text-2xl font-semibold text-on-background">Payment Method</h2>
              <div className="grid grid-cols-1 gap-4">
                {paymentOptions.map((option) => {
                  const isSelected = paymentMethod === option.id;

                  return (
                    <button
                      key={option.id}
                      className={`rounded-xl p-6 transition-all duration-300 flex items-start gap-4 text-left relative overflow-hidden ${
                        isSelected
                          ? 'bg-surface-container-lowest shadow-[0px_12px_32px_rgba(27,28,26,0.06)] ring-1 ring-primary/30'
                          : 'bg-surface-container-low hover:bg-surface-container'
                      }`}
                      onClick={() => setPaymentMethod(option.id)}
                      type="button"
                    >
                      <div className="relative flex items-center justify-center w-6 h-6 mt-1">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? 'border-primary' : 'border-outline'}`}>
                          <div className={`w-2.5 h-2.5 rounded-full bg-primary transition-transform ${isSelected ? 'scale-100' : 'scale-0'}`}></div>
                        </div>
                      </div>
                      <div className="flex-1">
                        <span className="block font-headline font-semibold text-lg text-on-background">{option.title}</span>
                        <span className="block font-body text-sm text-on-surface-variant mt-1">{option.description}</span>
                      </div>
                      <span className="material-symbols-outlined text-on-surface-variant">{option.icon}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-surface-container-high">
              <label className="flex items-start">
                <div className="relative flex items-center justify-center w-5 h-5 mr-3 mt-1">
                  <input checked className="peer sr-only" readOnly type="checkbox"/>
                  <div className="w-5 h-5 rounded bg-primary border-2 border-primary flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-on-primary text-[16px]">check</span>
                  </div>
                </div>
                <span className="font-body text-on-background">Billing address matches the visitor delivery details entered in checkout.</span>
              </label>
            </div>
          </section>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="sticky top-12 bg-surface-container-low rounded-2xl p-8 lg:p-10">
            <h2 className="font-headline text-2xl font-semibold text-on-background mb-8">Order Summary</h2>
            <div className="space-y-6 mb-8">
              {cartItems.map((item) => (
                <div key={`${item.collectionId}-${item.id}`} className="flex gap-4 items-center">
                  <div className="w-20 h-24 rounded-lg overflow-hidden bg-surface-container-lowest flex-shrink-0">
                    <img alt={item.title} className="w-full h-full object-cover" src={item.img}/>
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-headline font-semibold text-on-background text-lg">{item.title}</h3>
                    <p className="font-body text-sm text-on-surface-variant">{item.collectionTitle}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="font-body text-sm text-on-surface-variant">Qty: {item.quantity}</span>
                      <span className="font-headline font-semibold text-on-background">{formatCurrency(item.lineTotal)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-4 pt-6 border-t border-outline-variant/30">
              <div className="flex justify-between font-body text-on-surface-variant">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between font-body text-on-surface-variant">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Complimentary' : formatCurrency(shipping)}</span>
              </div>
              <div className="flex justify-between font-body text-on-surface-variant">
                <span>Taxes</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="flex justify-between font-headline font-bold text-2xl text-on-background pt-4 mt-2">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
            <button className="w-full mt-10 bg-gradient-to-br from-primary to-primary-container text-on-primary font-headline font-semibold text-lg py-4 rounded-xl hover:shadow-[0px_12px_32px_rgba(124,88,0,0.2)] transition-all duration-300 transform hover:-translate-y-0.5 flex justify-center items-center gap-2 disabled:opacity-70 disabled:transform-none" disabled={isSubmitting} onClick={() => setShowChoiceModal(true)} type="button">
              <span className="material-symbols-outlined" style={{fontVariationSettings: '"FILL" 1'}}>lock</span>
              {isSubmitting ? `Processing ${getPaymentMethodLabel(paymentMethod)}` : `Confirm with ${getPaymentMethodLabel(paymentMethod)}`}
            </button>
            <p className="text-center font-body text-xs text-on-surface-variant mt-4 flex justify-center items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">shield</span>
              Payments are secure and encrypted.
            </p>
          </div>
        </div>
      </div>

      {showChoiceModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/45 px-6">
          <div className="w-full max-w-lg rounded-[2rem] bg-surface-container-lowest p-8 shadow-[0_24px_80px_rgba(0,0,0,0.25)] border border-outline-variant/20">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="font-headline text-3xl font-bold text-on-surface">
                  {hasRealAccountSession ? 'Choose checkout mode' : 'Login or continue as guest'}
                </h2>
                <p className="font-body text-on-surface-variant mt-3">
                  {hasRealAccountSession
                    ? 'If you continue with your account, this order will sync to My Orders automatically.'
                    : 'Before confirming the order, choose whether to sign in first or continue as a guest.'}
                </p>
              </div>
              <button
                className="rounded-full p-2 text-on-surface-variant hover:text-primary hover:bg-primary/5 transition-colors"
                onClick={() => setShowChoiceModal(false)}
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                className="rounded-2xl bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-5 font-headline font-bold text-lg"
                onClick={handlePrimaryChoice}
                type="button"
              >
                {hasRealAccountSession ? 'Complete with my account' : 'Login first'}
              </button>
              <button
                className="rounded-2xl border border-outline/30 px-6 py-5 font-headline font-bold text-lg text-on-surface hover:bg-surface-container-low transition-colors"
                onClick={() => handleFinalizeOrder('guest')}
                type="button"
              >
                Continue as guest
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
