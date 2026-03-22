import Link from "next/link";
import { ArrowRight, Zap, Shield, BarChart3, Globe, CheckCircle, ChevronDown } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-[#EFEEF1] font-sans overflow-x-hidden">

      {/* NAV */}
      <nav className="border-b border-white/10 bg-[#0d1117]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-[#8DC63F]">PayFlow</span>
          <div className="flex items-center gap-6">
            <Link href="#features" className="text-sm text-[#BAC3CB] hover:text-[#EFEEF1] transition-colors">
              Features
            </Link>
            <Link href="#why" className="text-sm text-[#BAC3CB] hover:text-[#EFEEF1] transition-colors">
              Why PayFlow
            </Link>
            <Link href="/login" className="text-sm text-[#BAC3CB] hover:text-[#EFEEF1] transition-colors">
              Sign in
            </Link>
            <Link
              href="/register"
              className="text-sm border border-[#8DC63F]/60 text-[#8DC63F] px-4 py-2 rounded-full hover:bg-[#8DC63F]/10 transition-colors"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Decorative background layers */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[#8DC63F]/5 blur-[120px]" />
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-[#8DC63F]/5 blur-[100px]" />
          <svg className="absolute top-20 left-10 opacity-10" width="200" height="200" viewBox="0 0 200 200">
            {Array.from({ length: 6 }).map((_, row) =>
              Array.from({ length: 6 }).map((_, col) => (
                <circle key={`${row}-${col}`} cx={col * 35 + 10} cy={row * 35 + 10} r="2" fill="#8DC63F" />
              ))
            )}
          </svg>
          <svg className="absolute bottom-32 right-16 opacity-10" width="200" height="200" viewBox="0 0 200 200">
            {Array.from({ length: 6 }).map((_, row) =>
              Array.from({ length: 6 }).map((_, col) => (
                <circle key={`${row}-${col}`} cx={col * 35 + 10} cy={row * 35 + 10} r="2" fill="#8DC63F" />
              ))
            )}
          </svg>
          <svg className="absolute top-40 right-32 opacity-10" width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="50" stroke="#8DC63F" strokeWidth="8" fill="none" />
          </svg>
          <svg className="absolute bottom-40 left-1/3 opacity-10" width="60" height="60" viewBox="0 0 60 60">
            <circle cx="30" cy="30" r="24" stroke="#BAC3CB" strokeWidth="4" fill="none" />
          </svg>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 border border-[#8DC63F]/40 text-[#8DC63F] text-xs px-4 py-1.5 rounded-full mb-8 tracking-widest uppercase">
            <Zap className="w-3 h-3" />
            Instant. Secure. Reliable.
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold leading-tight tracking-tight mb-6">
            Move money at the{" "}
            <span
              className="text-[#8DC63F]"
              style={{ textShadow: "0 0 40px rgba(141,198,63,0.4)" }}
            >
              speed of now
            </span>
          </h1>
          <p className="text-lg text-[#BAC3CB] max-w-2xl mx-auto mb-10 leading-relaxed">
            PayFlow is a modern financial transfer platform built for people who expect
            instant settlement, full transparency, and zero complexity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 bg-[#8DC63F] text-[#0d1117] px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-[#a0d855] transition-colors"
            >
              Create free account
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 border border-white/15 text-[#EFEEF1] px-8 py-3.5 rounded-full text-sm font-medium hover:bg-white/5 transition-colors"
            >
              Sign in
            </Link>
          </div>
          <div className="mt-20 flex flex-col items-center gap-2 text-[#BAC3CB] animate-bounce">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ChevronDown className="w-4 h-4 text-[#8DC63F]" />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "< 1s", label: "Transfer speed" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "256-bit", label: "Encryption" },
            { value: "24/7", label: "Availability" },
          ].map((s) => (
            <div key={s.label}>
              <p
                className="text-4xl font-bold text-[#8DC63F] mb-1"
                style={{ textShadow: "0 0 20px rgba(141,198,63,0.3)" }}
              >
                {s.value}
              </p>
              <p className="text-[#BAC3CB] text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-28">
        <div className="text-center mb-16">
          <p className="text-[#8DC63F] text-xs tracking-widest uppercase mb-3">Features</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[#EFEEF1] mb-4">
            Everything you need
          </h2>
          <p className="text-[#BAC3CB] text-base max-w-xl mx-auto">
            Built with the same patterns used in production fintech systems.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              icon: <Zap className="w-5 h-5 text-[#8DC63F]" />,
              title: "Instant Transfers",
              desc: "Synchronous settlement with immediate balance updates. No waiting, no polling.",
            },
            {
              icon: <Shield className="w-5 h-5 text-[#8DC63F]" />,
              title: "Secure by Design",
              desc: "JWT authentication, BCrypt hashing, pessimistic locks, and idempotency keys on every request.",
            },
            {
              icon: <BarChart3 className="w-5 h-5 text-[#8DC63F]" />,
              title: "Full Audit Trail",
              desc: "Every transaction is logged with status, timestamps, and a complete history accessible anytime.",
            },
            {
              icon: <Globe className="w-5 h-5 text-[#8DC63F]" />,
              title: "Multiple Accounts",
              desc: "Create and manage as many accounts as you need under a single profile.",
            },
            {
              icon: <CheckCircle className="w-5 h-5 text-[#8DC63F]" />,
              title: "Idempotent Operations",
              desc: "Retry-safe transfers using idempotency keys. Duplicates are detected and rejected automatically.",
            },
            {
              icon: <ArrowRight className="w-5 h-5 text-[#8DC63F]" />,
              title: "Event-Driven Core",
              desc: "Asynchronous processing via Apache Kafka with circuit breaker protection on the producer.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm hover:border-[#8DC63F]/30 hover:bg-white/[0.05] transition-all duration-300"
              style={{ boxShadow: "0px 4px 8px rgba(0,0,0,0.25)" }}
            >
              <div className="w-10 h-10 rounded-xl bg-[#8DC63F]/10 border border-[#8DC63F]/20 flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="font-semibold text-[#EFEEF1] mb-2">{f.title}</h3>
              <p className="text-[#BAC3CB] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY PAYFLOW */}
      <section id="why" className="border-t border-white/10 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#8DC63F] text-xs tracking-widest uppercase mb-3">Why PayFlow</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#EFEEF1] mb-6 leading-tight">
              Built with enterprise patterns,<br />made simple to use
            </h2>
            <p className="text-[#BAC3CB] leading-relaxed mb-8">
              PayFlow demonstrates how production-grade financial systems are built —
              event-driven architecture, idempotency, optimistic and pessimistic locking,
              and a full audit trail — all behind a clean and intuitive interface.
            </p>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 border border-[#8DC63F]/50 text-[#8DC63F] px-6 py-3 rounded-full text-sm hover:bg-[#8DC63F]/10 transition-colors"
            >
              Get started for free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { stat: "0ms", label: "Extra latency from idempotency checks" },
              { stat: "ACID", label: "Transactions with full rollback support" },
              { stat: "RFC 7807", label: "Standardized error responses" },
              { stat: "Kafka", label: "Async processing with retry logic" },
            ].map((s) => (
              <div
                key={s.label}
                className="p-5 rounded-2xl border border-white/10 bg-white/[0.03]"
                style={{ boxShadow: "0px 4px 8px rgba(52,80,103,0.25)" }}
              >
                <p
                  className="text-2xl font-bold text-[#8DC63F] mb-1"
                  style={{ textShadow: "0 0 16px rgba(141,198,63,0.3)" }}
                >
                  {s.stat}
                </p>
                <p className="text-[#BAC3CB] text-xs leading-snug">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#8DC63F]/5 blur-[100px] rounded-full" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#EFEEF1] mb-4">
            Ready to move money smarter?
          </h2>
          <p className="text-[#BAC3CB] mb-10 text-base">
            Create your free account in seconds and start transferring today.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-[#8DC63F] text-[#0d1117] px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-[#a0d855] transition-colors"
          >
            Create free account
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-[#8DC63F] font-bold text-lg">PayFlow</span>
          <p className="text-[#BAC3CB] text-sm">© 2026 PayFlow. Built for learning purposes.</p>
        </div>
      </footer>
    </div>
  );
}
