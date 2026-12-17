import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { NATAL_SCRIPT } from "@/components/natal";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Learn with Teacher Thaís",
  description:
    "Aulas de inglês online com a Teacher Thaís — individuais, em dupla ou em turma, com conversação desde o primeiro dia e teste de nivelamento aberto para todos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${dmSans.variable} ${playfair.variable} h-full antialiased`}
      // o NATAL_SCRIPT pode adicionar data-natal antes da hidratação
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: NATAL_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
