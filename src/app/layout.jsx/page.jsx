"use client";

import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function RootLayout({ children }) {
  const pathname = usePathname();

  const navLinkClass = (path) => {
    if (path === "/blog") {
      return pathname.startsWith("/blog")
        ? "text-blue-600 font-bold"
        : "text-gray-600 hover:text-blue-500";
    }

    return pathname === path
      ? "text-blue-600 font-bold"
      : "text-gray-600 hover:text-blue-500";
  };

  return (
    <html lang="id">
      <body className="bg-gray-50 text-gray-900">
        <nav className="p-4 bg-white shadow-md flex gap-6">
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>

          <Link href="/blog" className={navLinkClass("/blog")}>
            Blog
          </Link>

          <Link href="/about" className={navLinkClass("/about")}>
            About
          </Link>
        </nav>

        <main className="container mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
