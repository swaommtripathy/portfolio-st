import Head from "next/head";
import Link from "next/link";
import React from "react";

const siteTitle = "Your Name — Portfolio";

export default function Layout({ children }: { children: React.ReactNode }) {
  const nav = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <Head>
        <title>{siteTitle}</title>
        <meta name="description" content="Personal portfolio and blog" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold">
            <Link href="/">SWA OMM TRIPATHY</Link>
          </h1>

          <nav aria-label="Main navigation" className="space-x-4 text-sm">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="text-gray-700 hover:text-gray-900">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10 flex-1">{children}</main>

      <footer className="border-t bg-white">
        <div className="container mx-auto px-4 py-6 text-sm text-center text-gray-600">
          <div>© {new Date().getFullYear()} SWA OMM TRIPATHY. All rights reserved.</div>
          <div className="mt-2">
            <Link href="/about" className="text-gray-600 hover:text-gray-900">
              About
            </Link>
            <span className="mx-2">•</span>
            <a href="mailto:swaomm103@gmail.com" className="text-gray-600 hover:text-gray-900">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
