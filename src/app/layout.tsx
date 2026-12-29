import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "XeloFlow Income & Wealth Playbook ($39 Interactive Guide)",
  description:
    "Grounded 4-track interactive execution guide on earning your first extra $500–$1,000/mo via micro-assets, scoped services, e-commerce unit economics, and disciplined market risk—plus routing surplus straight into XeloFlow.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${displayFont.variable} ${sansFont.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#D4F268] selection:text-[#141312]">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div
            className="absolute -top-32 -left-24 h-[440px] w-[440px] rounded-full blur-3xl"
            style={{ background: "var(--orb-blush)" }}
          />
          <div
            className="absolute top-[20%] -right-24 h-[480px] w-[480px] rounded-full blur-3xl"
            style={{ background: "var(--orb-peach)" }}
          />
          <div
            className="absolute -bottom-32 left-[22%] h-[460px] w-[460px] rounded-full blur-3xl"
            style={{ background: "var(--orb-lime)" }}
          />
        </div>
        {children}
      </body>
    </html>
  );
}
