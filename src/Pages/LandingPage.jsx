import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import heroBg from "../assets/hero-bg.jpg"; // 👈 important

function LandingPage({ onNavigate }) {
  const slides = [
    { title: "Dashboard Overview", color: "bg-brand-light" },
    { title: "Resume Builder", color: "bg-accent-light" },
    { title: "Application Tracker", color: "bg-accent-soft" }
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-surface-soft text-primary">

      {/* HEADER */}
      <header className="w-full px-8 md:px-12 lg:px-16 py-4 flex justify-between items-center">
        <h1 className="text-lg font-bold tracking-tight">LUMP</h1>

        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate("login")}
            className="text-muted hover:text-primary transition"
          >
            Login
          </button>

          <button
            onClick={() => onNavigate("register")}
            className="btn-primary"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* 🔥 HERO WITH BACKGROUND IMAGE */}
      <section className="relative w-full py-16 md:py-20 overflow-hidden">

        {/* BACKGROUND */}
        <div className="absolute inset-0 -z-10">
          

          {/* overlay for readability */}
          <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]" />
        </div>

        {/* CONTENT */}
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-light/80 text-primary px-4 py-1 rounded-full text-xs border border-brand-secondary mb-4">
              <Sparkles size={14} />
              Career Management Platform
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Accelerate Your Career Growth with a{" "}
              <span className="text-accent-primary">
                Unified Platform
              </span>
            </h2>

            <p className="text-muted leading-relaxed mb-5 max-w-md">
              Streamline your job search by managing applications, building professional resumes,
              and preparing for interviews — all within a single intelligent dashboard.
            </p>

            <button
              onClick={() => onNavigate("register")}
              className="btn-primary flex items-center gap-2"
            >
              Get Started
              <ArrowRight size={18} />
            </button>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="card h-[240px] md:h-[280px] flex items-center justify-center overflow-hidden">

              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`w-full h-full rounded-xl flex items-center justify-center text-base font-semibold ${slides[index].color}`}
              >
                {slides[index].title}
              </motion.div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-5">
        {[
          {
            title: "Resume Builder",
            desc: "Design ATS-optimized resumes aligned with modern hiring standards."
          },
          {
            title: "Application Tracking",
            desc: "Organize and monitor every opportunity with clarity and structure."
          },
          {
            title: "Interview Preparation",
            desc: "Improve performance with intelligent mock interview practice."
          }
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -6, scale: 1.02 }}
            className="card"
          >
            <h3 className="text-lg font-semibold mb-2 text-primary">
              {item.title}
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </section>

      {/* CTA */}
      <section className="text-center py-12 bg-brand-primary">
        <h2 className="text-2xl font-semibold mb-4 text-white">
          Take Control of Your Career Journey
        </h2>

        <button
          onClick={() => onNavigate("register")}
          className="btn-primary"
        >
          Create Your Free Account
        </button>
      </section>

    </div>
  );
}

export default LandingPage;