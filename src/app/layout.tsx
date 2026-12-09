import type { Metadata } from "next";
import { Navbar } from "../components/layout/Navbar";
import "../globals.css";

export const metadata: Metadata = {
  title: "ReserveX — Freelance Business & Project Management",
  description:
    "Every project. Every client. Everything in sync. Built for independent professionals and creative studios.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#F7F7F4] text-[#20231F] font-sans antialiased">
        <Navbar />
        <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {children}
        </main>
        <footer className="border-t border-[#E5E7E2]/80 bg-white/60 mt-auto">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#747970]">
            <span>ReserveX — Freelance Studio &amp; Client Operations</span>
            <span>Projects · Clients · Deliverables · INR Financials</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
