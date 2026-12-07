/**
 * Customer feedback shown on the home page.
 *
 * Rules: English reviews only, copied word for word from real customers. Never write or
 * translate reviews. The section is hidden while this list is empty.
 *
 * To add Facebook reviews: open the page's Reviews tab while logged in and copy each English
 * review's text, the reviewer's first name and the date into a new entry with `source: 'facebook'`.
 */
export interface Review {
  /** The customer's exact words (English). */
  quote: string;
  /** First name or initials, as shown publicly. */
  name?: string;
  source: 'facebook' | 'whatsapp';
  /** e.g. "CD200 owner", only if known. */
  bike?: string;
  /** e.g. "Nov 2025", only if known. */
  date?: string;
  /** Concept placeholder for the client preview (not a real review). Each build warns while any remain. Replace before launch. */
  sample?: boolean;
}

export const reviews: Review[] = [
  // ── CONCEPT PLACEHOLDERS (names and text are made up): replace with real English reviews before launch ──
  {
    quote: 'Ordered rear shocks for my CD200 and they fitted perfectly. Paid cash on delivery, very easy.',
    name: 'Kasun P.',
    bike: 'CD200 owner',
    source: 'facebook',
    sample: true,
  },
  {
    quote: 'The stainless mudguards look amazing and the quality is top. Fast delivery too.',
    name: 'Nuwan S.',
    bike: 'CD125 owner',
    source: 'facebook',
    sample: true,
  },
  {
    quote: 'Sent a photo of my bike and they found the right part straight away. Highly recommended.',
    name: 'Dilshan R.',
    bike: 'CD185 owner',
    source: 'facebook',
    sample: true,
  },
];
