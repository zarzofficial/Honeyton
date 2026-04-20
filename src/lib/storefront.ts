export const TAX_RATE = 0.05;
export const STANDARD_SHIPPING_FEE = 15;
export const FREE_SHIPPING_THRESHOLD = 150;

export function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

export function calculateShipping(subtotal: number) {
  if (subtotal <= 0) {
    return 0;
  }

  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    return 0;
  }

  return STANDARD_SHIPPING_FEE;
}

export function calculateTax(subtotal: number) {
  return Number((subtotal * TAX_RATE).toFixed(2));
}

export function formatOrderDate(isoDate: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(isoDate));
}

export function formatDeliveryWindow(isoDate: string) {
  const date = new Date(isoDate);

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(date);

  return `${formattedDate} between 9:00 AM - 2:00 PM`;
}

export function createOrderNumber() {
  const randomSegment = Math.random().toString(36).slice(2, 6).toUpperCase();
  const dateSegment = Date.now().toString().slice(-4);

  return `HTN-${dateSegment}-${randomSegment}`;
}

export function getPaymentMethodLabel(method: 'apple-pay' | 'google-pay' | 'cash-on-delivery') {
  switch (method) {
    case 'apple-pay':
      return 'Apple Pay';
    case 'google-pay':
      return 'Google Pay';
    case 'cash-on-delivery':
      return 'Cash on Delivery';
    default:
      return method;
  }
}
