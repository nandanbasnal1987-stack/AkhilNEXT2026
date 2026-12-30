// Root layout for the redesigned pages. It is separate from (site)/layout.js on purpose:
// Bootstrap and the old global styles must not load here, and these styles must not leak there.
import Script from 'next/script';
import { SITE_URL, SITE_NAME } from '@/lib/seo';
import OnboardProvider from '@/onboarding/OnboardProvider';

const GA_ID = 'G-8S2DQW0014';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  icons: { icon: '/images/akhil-icon.svg' },
  verification: { google: 'googleecc3f06e10be9957.html' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* opens the onboarding / contact popups from any data-onboard element */}
        <OnboardProvider>{children}</OnboardProvider>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
