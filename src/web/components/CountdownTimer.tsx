import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./theme-provider";
import { Link } from "wouter";
import { ArrowRight, Zap } from "lucide-react";

function getTargetTime() {
  const stored = localStorage.getItem("dynex-countdown-target");
  if (stored) {
    const parsed = parseInt(stored);
    if (!isNaN(parsed) && parsed > Date.now()) return parsed;
  }
  const target = Date.now() + 36 * 60 * 60 * 1000;
  localStorage.setItem("dynex-countdown-target", String(target));
  return target;
}

function GlassDigit({ value, label, isDark }: { value: string; label: string; isDark: boolean }) {
  const [prev, setPrev] = useState(value);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (value !== prev) {
      setFlipping(true);
      const t = setTimeout(() => { setPrev(value); setFlipping(false); }, 300);
      return () => clearTimeout(t);
    }
  }, [value, prev]);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
      {/* Стеклянный блок */}
      <div style={{ position: "relative" }}>
        {/* Внешняя рамка-свечение */}
        <div style={{
          position: "absolute", inset: "-1px",
          borderRadius: "20px",
          background: isDark
            ? "linear-gradient(135deg, rgba(74,158,255,0.25) 0%, rgba(255,255,255,0.05) 50%, rgba(74,158,255,0.1) 100%)"
            : "linear-gradient(135deg, rgba(26,79,216,0.2) 0%, rgba(255,255,255,0.6) 50%, rgba(26,79,216,0.1) 100%)",
          zIndex: 0,
        }} />

        {/* Основной блок */}
        <div style={{
          position: "relative", zIndex: 1,
          width: "clamp(80px, 12vw, 110px)",
          height: "clamp(88px, 13vw, 120px)",
          borderRadius: "18px",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          overflow: "hidden",
          background: isDark
            ? "rgba(10,15,35,0.65)"
            : "rgba(255,255,255,0.55)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          boxShadow: isDark
            ? "0 8px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -1px 0 rgba(0,0,0,0.3)"
            : "0 8px 40px rgba(26,79,216,0.12), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(0,0,0,0.04)",
        }}>
          {/* Верхний блик */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: "50%",
            background: isDark
              ? "linear-gradient(to bottom, rgba(255,255,255,0.07), transparent)"
              : "linear-gradient(to bottom, rgba(255,255,255,0.7), transparent)",
            borderRadius: "18px 18px 0 0",
            pointerEvents: "none",
          }} />

          {/* Горизонтальная разделительная линия */}
          <div style={{
            position: "absolute", top: "50%", left: "8%", right: "8%",
            height: "1px",
            background: isDark
              ? "linear-gradient(90deg, transparent, rgba(74,158,255,0.15), transparent)"
              : "linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)",
          }} />

          {/* Цифра */}
          <AnimatePresence mode="popLayout">
            <motion.div
              key={value}
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(36px, 6vw, 60px)",
                fontWeight: 600,
                lineHeight: 1,
                fontVariantNumeric: "tabular-nums",
                color: isDark ? "#ffffff" : "#0a0e1a",
                letterSpacing: "-0.02em",
                position: "relative", zIndex: 1,
                textShadow: isDark ? "0 0 30px rgba(74,158,255,0.3)" : "none",
              }}
            >
              {value}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Лейбл */}
      <div style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: "10px", fontWeight: 300,
        letterSpacing: "0.25em", textTransform: "uppercase",
        color: isDark ? "rgba(143,163,199,0.6)" : "rgba(74,96,128,0.55)",
      }}>
        {label}
      </div>
    </div>
  );
}

export default function CountdownTimer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [timeLeft, setTimeLeft] = useState({ hours: 36, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = getTargetTime();
    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) { setTimeLeft({ hours: 0, minutes: 0, seconds: 0 }); return; }
      setTimeLeft({
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section style={{
      padding: "80px 24px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Фоновый gradient */}
      <div style={{
        position: "absolute", inset: 0,
        background: isDark
          ? "linear-gradient(135deg, rgba(8,12,28,1) 0%, rgba(13,27,75,0.5) 50%, rgba(8,12,28,1) 100%)"
          : "linear-gradient(135deg, rgba(240,244,255,1) 0%, rgba(210,222,255,0.6) 50%, rgba(240,244,255,1) 100%)",
      }} />

      {/* Орнамент-блоб слева */}
      <div style={{
        position: "absolute", top: "-40%", left: "-10%",
        width: "500px", height: "500px", borderRadius: "50%",
        background: isDark
          ? "radial-gradient(circle, rgba(26,79,216,0.12) 0%, transparent 65%)"
          : "radial-gradient(circle, rgba(26,79,216,0.07) 0%, transparent 65%)",
        filter: "blur(40px)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "-40%", right: "-10%",
        width: "400px", height: "400px", borderRadius: "50%",
        background: isDark
          ? "radial-gradient(circle, rgba(74,158,255,0.08) 0%, transparent 65%)"
          : "radial-gradient(circle, rgba(74,158,255,0.05) 0%, transparent 65%)",
        filter: "blur(40px)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "860px", margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Верхний лейбл с иконкой */}
        <div style={{ textAlign: "center", marginBottom: "12px" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: isDark ? "rgba(74,158,255,0.1)" : "rgba(26,79,216,0.07)",
            border: isDark ? "1px solid rgba(74,158,255,0.2)" : "1px solid rgba(26,79,216,0.15)",
            borderRadius: "20px", padding: "5px 16px",
          }}>
            <Zap size={11} color={isDark ? "#4a9eff" : "#1a4fd8"} fill={isDark ? "#4a9eff" : "#1a4fd8"} />
            <span style={{
              fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400,
              letterSpacing: "0.3em", textTransform: "uppercase",
              color: isDark ? "#4a9eff" : "#1a4fd8",
            }}>Специальное предложение</span>
          </div>
        </div>

        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 300,
          color: isDark ? "#e8edf8" : "#0a0e1a",
          textAlign: "center", marginBottom: "4px", lineHeight: 1.2,
        }}>
          Успейте заказать со скидкой
        </h2>

        <div className="gradient-text" style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(56px, 12vw, 104px)",
          fontWeight: 700, lineHeight: 1,
          textAlign: "center", marginBottom: "8px",
          display: "block",
        }}>30%</div>

        <p style={{
          fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 300,
          color: isDark ? "rgba(143,163,199,0.65)" : "rgba(74,96,128,0.65)",
          textAlign: "center", marginBottom: "44px", letterSpacing: "0.06em",
        }}>
          До окончания акции осталось
        </p>

        {/* Таймер */}
        <div style={{
          display: "flex", alignItems: "flex-start",
          justifyContent: "center", gap: "8px",
          marginBottom: "52px",
        }}>
          <GlassDigit value={pad(timeLeft.hours)} label="Часов" isDark={isDark} />

          {/* Разделитель */}
          <div style={{
            display: "flex", flexDirection: "column", gap: "10px",
            paddingTop: "clamp(20px, 3vw, 32px)",
          }}>
            {[0, 1].map(i => (
              <motion.div
                key={i}
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
                style={{
                  width: "5px", height: "5px", borderRadius: "50%",
                  background: isDark ? "rgba(74,158,255,0.5)" : "rgba(26,79,216,0.4)",
                  boxShadow: isDark ? "0 0 8px rgba(74,158,255,0.4)" : "none",
                }}
              />
            ))}
          </div>

          <GlassDigit value={pad(timeLeft.minutes)} label="Минут" isDark={isDark} />

          <div style={{
            display: "flex", flexDirection: "column", gap: "10px",
            paddingTop: "clamp(20px, 3vw, 32px)",
          }}>
            {[0, 1].map(i => (
              <motion.div
                key={i}
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
                style={{
                  width: "5px", height: "5px", borderRadius: "50%",
                  background: isDark ? "rgba(74,158,255,0.5)" : "rgba(26,79,216,0.4)",
                  boxShadow: isDark ? "0 0 8px rgba(74,158,255,0.4)" : "none",
                }}
              />
            ))}
          </div>

          <GlassDigit value={pad(timeLeft.seconds)} label="Секунд" isDark={isDark} />
        </div>

        {/* Кнопки */}
        <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
          <Link href="/products">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{
                display: "inline-flex", alignItems: "center", gap: "10px",
                fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 500,
                letterSpacing: "0.2em", textTransform: "uppercase",
                padding: "15px 44px",
                background: "linear-gradient(135deg, #1a4fd8 0%, #2563eb 100%)",
                color: "#fff", border: "none", borderRadius: "12px",
                cursor: "pointer",
                boxShadow: "0 4px 28px rgba(26,79,216,0.45), inset 0 1px 0 rgba(255,255,255,0.15)",
                position: "relative", overflow: "hidden",
              }}
            >
              {/* Блик */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "50%",
                background: "linear-gradient(to bottom, rgba(255,255,255,0.12), transparent)",
                borderRadius: "12px 12px 0 0", pointerEvents: "none",
              }} />
              Заказать сейчас
              <ArrowRight size={14} strokeWidth={1.5} />
            </motion.button>
          </Link>
        </div>

      </div>
    </section>
  );
}
