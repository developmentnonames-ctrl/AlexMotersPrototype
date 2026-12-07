/**
 * Home-page FAQ. Answers only use facts confirmed by the client (Facebook page / brief).
 * TODO before launch: add the client's returns / exchange policy.
 */
import { site } from './site';

export interface FaqItem {
  q: string;
  a: string;
}

export const faq: FaqItem[] = [
  {
    q: 'How do I know a part fits my bike?',
    a: `Every listing shows the models it fits (CD125, CD185 or CD200), and you can filter the shop by your bike. Not sure? Call or WhatsApp ${site.phone.display} with a photo of your bike and we'll find the right part.`,
  },
  {
    q: 'How does cash on delivery work?',
    a: 'Place your order online and pay the courier in cash when your parts arrive. Cash on delivery is available anywhere in Sri Lanka.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Orders are delivered island-wide in about 2 days. The delivery charge is confirmed with your order.',
  },
  {
    q: 'Can I collect my order instead?',
    a: `Yes. Choose "Pickup" at checkout and collect your parts in ${site.location.locality}.`,
  },
  {
    q: 'Which payment methods do you accept?',
    a: 'Cash on delivery, Visa and Mastercard.',
  },
  {
    q: 'What is the 304 stainless steel warranty?',
    a: 'Our 304 stainless steel parts (header pipes, mudguards, carriers, guards and hardware) carry a lifetime warranty. 304 stainless does not rust or peel like chrome-plated steel.',
  },
  {
    q: 'Are these genuine Honda parts?',
    a: 'No. These are quality aftermarket parts, made in Japan and Taiwan, for the Honda CD125, CD185 and CD200. Alex Motors is not affiliated with Honda.',
  },
];
