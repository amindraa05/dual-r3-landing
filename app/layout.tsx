import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dual R3 — NAS100 Elev8 Expert Advisor",
  description:
    "Dual-regime NAS100 trading system for Elev8. Bull engine + dedicated bear shorts. MT5 Every-tick research portfolio. Contact amindraa05@gmail.com",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
