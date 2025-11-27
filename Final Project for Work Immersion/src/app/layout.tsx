import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "School Information and Announcement System",
  description: "Official school hub for announcements, news, events, and resources."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        <div className="min-h-screen flex flex-col">
          <header className="bg-primary text-white shadow">
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
              <p className="text-sm uppercase tracking-wide text-slate-200">
                School Information & Announcement System
              </p>
              <h1 className="text-2xl font-semibold">San Jacinto National High School</h1>
            </div>
            <nav className="bg-primary-dark">
              <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap gap-4 text-sm">
                {[
                  { href: "/", label: "Home" },
                  { href: "/announcements", label: "Announcements" },
                  { href: "/news", label: "News" },
                  { href: "/events", label: "Events" },
                  { href: "/directory", label: "Directory" },
                  { href: "/downloads", label: "Downloads" },
                  { href: "/admin", label: "Admin" }
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-slate-100 hover:text-white font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </nav>
          </header>
          <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">{children}</main>
          <footer className="bg-slate-900 text-slate-100 text-sm py-6">
            <div className="max-w-6xl mx-auto px-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <p>© {new Date().getFullYear()} School Information and Announcement System</p>
              <p className="text-slate-400">Built with Next.js & Tailwind CSS</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

