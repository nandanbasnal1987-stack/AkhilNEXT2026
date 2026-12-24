import type { Metadata } from 'next';
import PricingClient from './_components/PricingClient';

export const metadata: Metadata = {
  title: 'Augastam Clinic Pricing | AI EMR and Clinic Software from ₹599 a month',
  description:
    'Augastam Clinic plans from ₹599 a month: AI clinical notes, EMR, appointments, billing, ABDM and WhatsApp. Sign up, pay and start consulting today.',
  other: {
    'claude:search':
      'Pricing page for Augastam Clinic, an AI-powered EMR and clinic management software. Compare the Starter, Value and Pro plans, switch team size, see every add-on charge, then sign up and pay in a guided checkout. Clean light and dark layout; similar to a SaaS pricing page.',
  },
};

export default function AugastamPricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Augastam Clinic',
            applicationCategory: 'HealthApplication',
            publisher: { '@type': 'Organization', name: 'Akhil Systems Pvt. Ltd.' },
            offers: {
              '@type': 'AggregateOffer',
              priceCurrency: 'INR',
              lowPrice: '599',
              highPrice: '2499',
              offerCount: '3',
            },
          }),
        }}
      />
      <PricingClient />
    </>
  );
}