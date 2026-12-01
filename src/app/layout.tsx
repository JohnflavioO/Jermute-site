import type { Metadata } from "next";
import { Noto_Serif, Open_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jermute.adv.br"),
  title: {
    default: "Jermute Moraes Advocacia",
    template: "%s · Jermute Moraes Advocacia",
  },
  description:
    "Assessoria jurídica em família, patrimônio e recursos. Atendimento direto com o advogado, por vídeo e presencial quando necessário.",
  // Prévia: não indexar até a aprovação e a migração (docs/ponto-de-partida.md §6)
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${notoSerif.variable} ${openSans.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-ivory text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
