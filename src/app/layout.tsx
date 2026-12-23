import React from "react";
import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Currículo Studio — Crie seu currículo profissional",
  description: "Crie um currículo profissional com prévia ao vivo, personalização de cores e exportação gratuita em PDF. Seus dados permanecem no navegador.",
};
export default function RootLayout({ children }:Readonly<{children:React.ReactNode}>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
