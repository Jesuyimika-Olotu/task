import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../app/components/navbar";

export const metadata: Metadata = {
  title: "Task — Real Skills. Real Tasks. Real Opportunities.",
  description:
    "A structured micro-task marketplace connecting students with real work opportunities.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
