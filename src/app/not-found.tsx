import Link from "next/link";
import NavbarWrapper from "@/components/NavbarWrapper";
import Footer from "@/components/Footer";
import { Home, ArrowLeft, Search, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white flex flex-col">
      <NavbarWrapper />

      <main className="flex-1 relative flex items-center justify-center overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute top-1/4 left-0 w-[700px] h-[700px] bg-primary/5 rounded-full blur-3xl pointer-events-none -translate-x-1/2" />
        <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none translate-x-1/3" />

        {/* Grid background pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
          style={{
            backgroundSize: "40px 40px",
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          }}
        />

        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">

          {/* Animated 404 number */}
          <div className="relative mb-8">
            <span className="text-[10rem] md:text-[14rem] font-black leading-none tracking-tighter bg-gradient-to-b from-primary/25 via-primary/10 to-transparent bg-clip-text text-transparent select-none">
              404
            </span>
            {/* Floating accent dot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
          </div>

          {/* Content card */}
          <div className="bg-card border border-border-muted rounded-3xl p-8 md:p-10 shadow-xl dark:shadow-2xl dark:shadow-black/20 -mt-16 relative">
            {/* Top accent bar */}
            <div className="absolute top-0 inset-x-8 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent rounded-full" />

            <div className="w-14 h-14 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Search className="w-7 h-7 text-primary" />
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold text-foreground mb-3 tracking-tight">
              Page Not Found
            </h1>
            <p className="text-text-muted leading-relaxed mb-8 max-w-md mx-auto">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
              Let&apos;s get you back on track.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold py-3.5 px-7 rounded-xl shadow-lg shadow-primary/20 transition-all duration-200 active:scale-[0.97]"
              >
                <Home className="w-4 h-4" />
                Back to Home
              </Link>
              <Link
                href="/pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-background border border-border-muted hover:border-primary/40 text-foreground font-bold py-3.5 px-7 rounded-xl shadow-sm transition-all duration-200 active:scale-[0.97]"
              >
                <ArrowLeft className="w-4 h-4" />
                View Pricing
              </Link>
            </div>
          </div>

          {/* Quick links */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm">
            <span className="text-text-muted">Quick links:</span>
            {[
              { href: "/platform", label: "Platform" },
              { href: "/solutions", label: "Solutions" },
              { href: "/about-us", label: "About Us" },
              { href: "/pricing", label: "Pricing" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-primary hover:text-primary-hover font-semibold transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Help prompt */}
          <div className="mt-8 inline-flex items-center gap-2 bg-card border border-border-muted rounded-full px-5 py-2.5 text-sm text-text-muted shadow-sm">
            <HelpCircle className="w-4 h-4 text-primary" />
            Need help?{" "}
            <a
              href="tel:+919630303150"
              className="text-primary font-semibold hover:text-primary-hover transition-colors"
            >
              Call us
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
