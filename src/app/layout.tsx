import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premium Auth App",
  description: "Next.js + Prisma + PostgreSQL Auth Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <div className="bg-decor">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
        </div>
        {children}
      </body>
    </html>
  );
}
