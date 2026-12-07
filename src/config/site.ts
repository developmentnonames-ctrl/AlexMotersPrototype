/**
 * Business details and site-wide content (not catalogue data — this stays after Medusa is connected).
 * Source: Alex Motors Facebook page.
 */
export type PaymentMethod = 'koko' | 'mintpay' | 'visa' | 'mastercard' | 'cod';

export const site = {
  name: 'Alex Motors',
  tagline: 'Honda CD125 · CD185 · CD200 aftermarket spare parts',
  description:
    'Alex Motors supplies aftermarket spare parts for classic Honda CD125, CD185 and CD200 motorcycles in Sri Lanka, with island-wide cash on delivery.',
  phone: {
    display: '077 886 0381',
    tel: '+94778860381',
  },
  /** International format without "+" for wa.me links. */
  whatsapp: '94778860381',
  location: {
    locality: 'Piliyandala',
    country: 'Sri Lanka',
    note: 'Local pickup available in Piliyandala',
  },
  /** Client's Facebook page. Empty string hides the Facebook links. */
  facebookUrl: 'https://www.facebook.com/profile.php?id=61556297631184',
  followers: '10K+',
  currency: 'lkr',
  payments: ['Cash on delivery', 'Visa', 'Mastercard'],
  /**
   * Payment logos shown in the footer under the description, in order (also: 'mintpay', 'cod').
   * Visa, Mastercard and cash on delivery are confirmed on the Facebook page;
   * KOKO (pay in instalments) must be confirmed by the client before launch.
   */
  acceptedPayments: ['koko', 'visa', 'mastercard', 'cod'] as PaymentMethod[],
} as const;

export const telHref = `tel:${site.phone.tel}`;

export function whatsappHref(message?: string) {
  const url = `https://wa.me/${site.whatsapp}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}
