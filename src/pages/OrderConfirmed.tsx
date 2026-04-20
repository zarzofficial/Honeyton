import { Link, Navigate, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { createWhatsAppUrl } from '../data/contact';
import { buildOrderWhatsAppMessage } from '../lib/orderMessaging';
import {
  formatCurrency,
  formatDeliveryWindow,
  formatOrderDate,
  getPaymentMethodLabel,
} from '../lib/storefront';

interface OrderConfirmedLocationState {
  cashNotice?: boolean;
}

export default function OrderConfirmed() {
  const location = useLocation();
  const { latestOrder } = useShop();

  if (!latestOrder) {
    return <Navigate replace to="/products" />;
  }

  const { cashNotice } =
    (location.state as OrderConfirmedLocationState | null) ?? {};

  const supportUrl = createWhatsAppUrl(
    `Hello Honeyton, I need help with order ${latestOrder.orderNumber}.`,
  );
  const orderWhatsAppUrl = createWhatsAppUrl(
    buildOrderWhatsAppMessage(latestOrder),
  );

  return (
    <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center gap-12 overflow-x-hidden px-4 py-12 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute top-0 left-1/2 -z-10 h-full w-full max-w-2xl -translate-x-1/2 opacity-20">
        <div className="absolute top-10 -left-10 h-64 w-64 rounded-full bg-primary-container blur-3xl"></div>
        <div className="absolute right-0 bottom-20 h-80 w-80 translate-x-1/4 rounded-full bg-secondary-container blur-3xl"></div>
      </div>

      {cashNotice && (
        <div className="w-full rounded-[1.5rem] border border-[#25D366]/30 bg-[#25D366]/10 px-6 py-5 text-center">
          <h2 className="font-headline text-2xl font-bold text-on-surface">
            Cash order confirmed
          </h2>
          <p className="mt-2 font-body text-on-surface-variant">
            Your cash order has been confirmed. If you want to send the full
            order details to WhatsApp, use the button below.
          </p>
          <a
            className="mt-4 inline-flex max-w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-center font-headline font-bold text-white sm:px-6"
            href={orderWhatsAppUrl}
            rel="noreferrer"
            target="_blank"
          >
            <span className="break-words">Send Order to WhatsApp</span>
            <span className="material-symbols-outlined text-lg">open_in_new</span>
          </a>
        </div>
      )}

      <div className="flex flex-col items-center space-y-6 text-center">
        <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-surface-container-lowest shadow-[0px_12px_32px_rgba(27,28,26,0.06)]">
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-container opacity-20"></div>
          <span
            className="material-symbols-outlined text-5xl text-primary"
            style={{ fontVariationSettings: '"FILL" 1' }}
          >
            check_circle
          </span>
        </div>
        <div className="space-y-2">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface sm:text-5xl">
            Thank You.
          </h1>
          <p className="mx-auto max-w-md font-body text-lg text-on-surface-variant">
            Your golden selection has been confirmed. We&apos;re preparing your
            order with care.
          </p>
        </div>
        <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-outline-variant/30 bg-surface-container-low px-4 py-2 text-center">
          <span className="font-label text-sm font-medium text-on-surface-variant">
            Order Number
          </span>
          <span className="font-headline break-all font-bold text-primary">
            #{latestOrder.orderNumber}
          </span>
        </div>
      </div>

      <div className="relative w-full overflow-hidden rounded-xl bg-surface-container-lowest p-6 shadow-[0px_12px_32px_rgba(27,28,26,0.06)] sm:p-10">
        <svg
          className="pointer-events-none absolute top-0 right-0 -mt-10 -mr-6 h-48 w-48 text-surface-container-high opacity-50 sm:-mr-10 sm:h-64 sm:w-64"
          fill="currentColor"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z"
            fill="currentColor"
          ></path>
        </svg>

        <div className="relative z-10 space-y-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-xl">
                  local_shipping
                </span>
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  Estimated Delivery
                </h3>
              </div>
              <p className="font-body text-on-surface-variant">
                {formatDeliveryWindow(latestOrder.estimatedDelivery)}
                <br />
                Placed on {formatOrderDate(latestOrder.placedAt)}
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-xl">
                  location_on
                </span>
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  Shipping Address
                </h3>
              </div>
              <p className="break-words font-body text-on-surface-variant">
                {latestOrder.customer.otherDetails}
                <br />
                {latestOrder.customer.areaName}, {latestOrder.customer.city}
                <br />
                WhatsApp: {latestOrder.customer.whatsappNumber}
              </p>
            </div>
          </div>

          <div className="h-px w-full bg-surface-container-high"></div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-xl">payments</span>
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  Payment Method
                </h3>
              </div>
              <p className="font-body text-on-surface-variant">
                {getPaymentMethodLabel(latestOrder.paymentMethod)}
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-xl">person</span>
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  Checkout Type
                </h3>
              </div>
              <p className="font-body text-on-surface-variant">
                {latestOrder.checkoutMode === 'account'
                  ? 'Synced to your account'
                  : 'Completed as guest'}
              </p>
            </div>
          </div>

          <div className="h-px w-full bg-surface-container-high"></div>

          <div className="space-y-6">
            <h3 className="font-headline text-xl font-bold text-on-surface">
              Your Selection
            </h3>
            <div className="flex flex-col gap-6">
              {latestOrder.items.map((item) => (
                <div
                  key={`${item.collectionId}-${item.id}`}
                  className="flex flex-col items-start gap-4 sm:flex-row sm:items-center"
                >
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-surface-container">
                    <img
                      alt={item.title}
                      className="h-full w-full object-cover"
                      src={item.img}
                    />
                  </div>
                  <div className="w-full min-w-0 flex-grow">
                    <h4 className="font-headline font-bold text-on-surface">
                      {item.title}
                    </h4>
                    <p className="break-words font-body text-sm text-on-surface-variant">
                      {item.collectionTitle} - {item.desc}
                    </p>
                  </div>
                  <div className="w-full text-left sm:w-auto sm:text-right">
                    <p className="font-headline font-bold text-on-surface">
                      {formatCurrency(item.lineTotal)}
                    </p>
                    <p className="font-body text-sm text-on-surface-variant">
                      Qty: {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px w-full bg-surface-container-high"></div>

          <div className="space-y-3">
            <div className="flex justify-between font-body text-on-surface-variant">
              <span>Subtotal</span>
              <span>{formatCurrency(latestOrder.subtotal)}</span>
            </div>
            <div className="flex justify-between font-body text-on-surface-variant">
              <span>Shipping</span>
              <span>
                {latestOrder.shipping === 0
                  ? 'Complimentary'
                  : formatCurrency(latestOrder.shipping)}
              </span>
            </div>
            <div className="flex justify-between font-body text-on-surface-variant">
              <span>Tax</span>
              <span>{formatCurrency(latestOrder.tax)}</span>
            </div>
            <div className="flex items-center justify-between border-t border-surface-container-high pt-4 font-headline text-xl font-bold text-on-surface">
              <span>Total</span>
              <span className="text-primary">
                {formatCurrency(latestOrder.total)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          to="/products"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-primary to-primary-container px-8 py-4 font-headline font-bold text-on-primary shadow-lg transition-all duration-300 hover:opacity-90 hover:shadow-xl sm:w-auto"
        >
          Continue Shopping
          <span className="material-symbols-outlined text-lg">
            arrow_forward
          </span>
        </Link>
        {latestOrder.paymentMethod === 'cash-on-delivery' && (
          <a
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 text-center font-headline font-bold text-white transition-all duration-300 hover:opacity-90 sm:w-auto sm:px-8"
            href={orderWhatsAppUrl}
            rel="noreferrer"
            target="_blank"
          >
            <span className="break-words">Send Order to WhatsApp</span>
            <span className="material-symbols-outlined text-lg">
              open_in_new
            </span>
          </a>
        )}
        <a
          className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-outline/30 px-8 py-4 font-headline font-bold text-primary transition-all duration-300 hover:bg-surface-container-low sm:w-auto"
          href={supportUrl}
          rel="noreferrer"
          target="_blank"
        >
          Track Order
          <span className="material-symbols-outlined text-lg">
            location_searching
          </span>
        </a>
      </div>

      <div className="mt-8 text-center">
        <p className="flex flex-wrap items-center justify-center gap-2 text-center font-body text-sm text-on-surface-variant">
          Need assistance?
          <a
            className="flex items-center gap-1 text-primary hover:underline underline-offset-4"
            href={supportUrl}
            rel="noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-sm">
              support_agent
            </span>
            WhatsApp Support
          </a>
        </p>
      </div>
    </div>
  );
}
