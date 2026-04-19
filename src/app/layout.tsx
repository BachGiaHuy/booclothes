import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "../components/Providers";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Booclothes | Quần áo",
  description: "Trải nghiệm sự sang trọng hiện đại với bộ sưu tập thời trang cao cấp của chúng tôi. Hiện đại, bền vững và thanh lịch.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-secondary text-primary font-light`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
