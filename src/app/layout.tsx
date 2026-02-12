import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/components/auth-provider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Bina Güçlendirme | Depreme Dayanıklı Yapılar",
    template: "%s | Güçlü Yapı Mühendislik",
  },
  description:
    "Profesyonel bina güçlendirme hizmetleri. Karbon fiber, çelik mantolama, betonarme güçlendirme yöntemleriyle depreme dayanıklı yapılar.",
  keywords: [
    "bina güçlendirme",
    "bina güçlendirme nedir",
    "bina güçlendirme maliyet",
    "karbon fiber güçlendirme",
    "deprem güçlendirme",
  ],
  authors: [{ name: "Güçlü Yapı Mühendislik" }],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Güçlü Yapı Mühendislik",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <AuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
