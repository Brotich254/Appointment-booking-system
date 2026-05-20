import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bookly | Appointment Booking System",
  description: "A full-stack appointment booking system built with Next.js and Prisma."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
