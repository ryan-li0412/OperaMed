import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "OperaMed — Gestão médica que respeita o seu tempo",
  description:
    "Plataforma SaaS premium de gestão para clínicas e consultórios médicos. Dashboard, agenda inteligente, pacientes, CRM e financeiro em um só lugar.",
  keywords: ["gestão médica", "clínica", "consultório", "saúde", "SaaS", "prontuário"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="bg-om-cream text-om-black antialiased">{children}</body>
    </html>
  );
}
