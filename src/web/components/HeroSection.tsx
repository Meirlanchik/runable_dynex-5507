import { useTheme } from "./theme-provider";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ paddingTop: "80px" }}
    >
      {/* Hero background photo — switches per theme */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          backgroundImage: isDark ? "url('/hero-bg.jpg')" : "url('/hero-bg-light.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? "linear-gradient(to bottom, rgba(10,14,26,0.55) 0%, rgba(10,14,26,0.2) 40%, rgba(10,14,26,0.5) 70%, rgba(10,14,26,1) 100%)"
            : "linear-gradient(to bottom, rgba(244,246,251,0.55) 0%, rgba(244,246,251,0.25) 55%, rgba(244,246,251,0.25) 100%)",
        }}
      />

      {/* Blue tint overlay — слева усиливаем для читаемости текста */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? "linear-gradient(to right, rgba(10,14,26,0.75) 0%, rgba(10,14,26,0.3) 55%, transparent 100%)"
            : "linear-gradient(to right, rgba(244,246,251,0.82) 0%, rgba(244,246,251,0.4) 55%, transparent 100%)",
        }}
      />

      {/* Glow orb — смещён влево */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: "700px", height: "700px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(26,79,216,0.12) 0%, transparent 70%)",
          top: "50%", left: "0%",
          transform: "translate(-20%, -55%)",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-10" style={{ paddingTop: "0" }}>
        <div style={{ maxWidth: "600px" }}>

          {/* Label */}
          <p
            className="fade-up"
            style={{
              fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 400,
              letterSpacing: "0.35em", textTransform: "uppercase",
              color: isDark ? "#7ab8ff" : "#1a4fd8",
              marginBottom: "20px", opacity: 0.9,
            }}
          >
            Премиум бытовая техника
          </p>

          {/* Heading */}
          <h1
            className="gradient-text fade-up fade-up-delay-1"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(56px, 9vw, 120px)",
              fontWeight: 300, lineHeight: 1.0,
              letterSpacing: "-0.01em", marginBottom: "28px",
            }}
          >
            DYNEX
          </h1>

          {/* Subtitle */}
          <p
            className="fade-up fade-up-delay-2"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(18px, 2.2vw, 28px)", fontWeight: 300,
              lineHeight: 1.55, letterSpacing: "0.01em",
              color: isDark ? "rgba(232,237,248,0.82)" : "rgba(10,14,26,0.8)",
              fontStyle: "italic", marginBottom: "44px",
              maxWidth: "480px",
            }}
          >
            это не просто техника.<br />Это новый уровень комфорта в вашем доме.
          </p>

          {/* CTA buttons */}
          <div className="fade-up fade-up-delay-3" style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginBottom: "64px" }}>
            <Link href="/products">
              <motion.button
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "10px",
                  fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 500,
                  letterSpacing: "0.2em", textTransform: "uppercase",
                  padding: "15px 44px",
                  background: "linear-gradient(135deg, #1a4fd8 0%, #2563eb 100%)",
                  color: "#fff", border: "none", borderRadius: "12px", cursor: "pointer",
                  boxShadow: "0 4px 28px rgba(26,79,216,0.45), inset 0 1px 0 rgba(255,255,255,0.15)",
                  position: "relative", overflow: "hidden",
                }}
              >
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: "50%",
                  background: "linear-gradient(to bottom, rgba(255,255,255,0.12), transparent)",
                  borderRadius: "12px 12px 0 0", pointerEvents: "none",
                }} />
                Все товары
                <ArrowRight size={14} strokeWidth={1.5} />
              </motion.button>
            </Link>
            <Link href="/about">
              <motion.button
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "10px",
                  fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 400,
                  letterSpacing: "0.18em", textTransform: "uppercase",
                  padding: "14px 36px",
                  background: isDark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.55)",
                  color: isDark ? "rgba(232,237,248,0.9)" : "rgba(10,14,26,0.8)",
                  border: isDark ? "1px solid rgba(255,255,255,0.14)" : "1px solid rgba(10,14,26,0.15)",
                  borderRadius: "12px", cursor: "pointer",
                  backdropFilter: "blur(12px)",
                  boxShadow: isDark ? "inset 0 1px 0 rgba(255,255,255,0.07)" : "inset 0 1px 0 rgba(255,255,255,0.9)",
                }}
              >
                О бренде
              </motion.button>
            </Link>
          </div>

          {/* Stats row */}
          <div
            className="fade-up fade-up-delay-4"
            style={{
              display: "flex", flexWrap: "wrap", gap: "32px",
              borderTop: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(10,14,26,0.1)",
              paddingTop: "28px",
            }}
          >
            {[
              { value: "20 000+", label: "Клиентов" },
              { value: "5 лет", label: "Сервис" },
              { value: "30%", label: "Скидка" },
              { value: "47", label: "Этапов контроля" },
            ].map((stat) => (
              <div key={stat.label}>
                <div style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(22px, 2.5vw, 32px)", fontWeight: 600,
                  color: isDark ? "#7ab8ff" : "#1a4fd8", lineHeight: 1, marginBottom: "4px",
                }}>{stat.value}</div>
                <div style={{
                  fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 300,
                  letterSpacing: "0.14em", textTransform: "uppercase",
                  color: isDark ? "rgba(200,215,240,0.6)" : "rgba(10,14,26,0.5)",
                }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2"
        style={{
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          opacity: 0.5,
        }}
      >
        <div
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "10px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: isDark ? "#8fa3c7" : "#4a6080",
          }}
        >
          Scroll
        </div>
        <div
          style={{
            width: "1px",
            height: "40px",
            background: isDark
              ? "linear-gradient(to bottom, rgba(74,158,255,0.6), transparent)"
              : "linear-gradient(to bottom, rgba(26,79,216,0.5), transparent)",
          }}
        />
      </div>
    </section>
  );
}
