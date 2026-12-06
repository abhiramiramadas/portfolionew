
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abhiramiramadas-portfolio.vercel.app"),
  title: "Abhirami Ramadas | Portfolio",
  description:
    "Abhirami Ramadas: final-year IT engineering student and builder. Projects include Attention Atlas (a Transformer from scratch), depscope, The Daily Abby and The Observatory.",
  openGraph: {
    title: "Abhirami Ramadas | Portfolio",
    description: "Things I've built, things I'm investigating. A Windows XP desktop you can explore.",
    url: "/",
    images: ["/profile.jpg"],
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased ${poppins.variable}`}>
        {children}
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
