import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BromoBoom - Mount Bromo Tour Packages",
  description: "Experience unforgettable Mount Bromo adventures with tailored tour packages crafted for explorers like you",
  icons: {
    icon: '/images/logo-icon.png',
    apple: '/images/logo-icon.png',
  },
  openGraph: {
    title: 'BromoBoom - Mount Bromo Tour Packages',
    description: 'Experience unforgettable Mount Bromo adventures with tailored tour packages crafted for explorers like you',
    url: 'https://bromoboom.com',
    siteName: 'BromoBoom',
    images: [
      {
        url: '/images/logo-dark.png',
        width: 800,
        height: 600,
        alt: 'BromoBoom Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
