import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Routewise — Cab Agency Management",
  description: "A smarter way to manage your fleet, drivers, bookings and customers.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
