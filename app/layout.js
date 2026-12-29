import './globals.css';
import './video.css';

export const metadata = {
  metadataBase: new URL('https://docs.chatb.business'),
  title: { default: 'ChatB Documentation', template: '%s | ChatB Documentation' },
  description: 'Learn how to use ChatB for ecommerce, institutions, travel agencies, CRM, finance, HR, messaging, and cloud storage.',
  applicationName: 'ChatB Documentation',
  keywords: ['ChatB', 'business messaging', 'ecommerce', 'CRM', 'WhatsApp API', 'documentation'],
  openGraph: {
    title: 'ChatB Documentation',
    description: 'Everything your team needs to get more from ChatB.',
    type: 'website',
    siteName: 'ChatB Documentation',
  },
  twitter: { card: 'summary_large_image', title: 'ChatB Documentation', description: 'Everything your team needs to get more from ChatB.' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
