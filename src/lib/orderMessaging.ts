import type { OrderRecord } from '../context/ShopContext';
import { getPaymentMethodLabel } from './storefront';

export function buildOrderWhatsAppMessage(order: OrderRecord) {
  const itemsSummary = order.items
    .map(
      (item) =>
        `- ${item.title} x${item.quantity} = $${item.lineTotal.toFixed(2)}`,
    )
    .join('\n');

  return [
    'New Honeyton order',
    `Order No: ${order.orderNumber}`,
    `Checkout: ${order.checkoutMode === 'account' ? 'Account' : 'Guest'}`,
    `Payment: ${getPaymentMethodLabel(order.paymentMethod)}`,
    `Customer: ${order.customer.fullName}`,
    `WhatsApp: ${order.customer.whatsappNumber}`,
    `Call: ${order.customer.callNumber || 'Not provided'}`,
    `City: ${order.customer.city}`,
    `Area: ${order.customer.areaName}`,
    `Address: ${order.customer.otherDetails}`,
    'Items:',
    itemsSummary,
    `Subtotal: $${order.subtotal.toFixed(2)}`,
    `Shipping: $${order.shipping.toFixed(2)}`,
    `Tax: $${order.tax.toFixed(2)}`,
    `Total: $${order.total.toFixed(2)}`,
  ].join('\n');
}
