export const supportPhoneDisplay = '+971 56 659 9123';
export const supportPhoneHref = '+971566599123';
export const supportEmail = 'concierge@honeyton.com';

export function createWhatsAppUrl(message?: string) {
  const baseUrl = `https://wa.me/${supportPhoneHref.replace(/\D/g, '')}`;

  if (!message) {
    return baseUrl;
  }

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}
