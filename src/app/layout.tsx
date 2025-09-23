import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prótese Capilar Master",
  description: "Descubra o segredo para se tornar um especialista em Prótese Capilar com o meu curso online abrangente. Com módulos cuidadosamente elaborados, você aprenderá desde as técnicas básicas até as avançadas, permitindo que alcance resultados excepcionais.",
  keywords: "prótese capilar, barbearia, curso, cabelo, aplicação, lucro",
  authors: [{ name: "Lucas Vinicius" }],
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
        <Analytics />
      </body>
    </html>
  );
}
