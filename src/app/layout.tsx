import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lucas Barbearia - Próteses Capilares",
  description: "Aprenda a aplicar próteses capilares e fature mais de R$ 2.000 por dia trabalhando apenas 2 horas. Curso completo com mais de 40 aulas.",
  keywords: "prótese capilar, barbearia, curso, cabelo, aplicação, lucro",
  authors: [{ name: "Daniele Benigno" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
