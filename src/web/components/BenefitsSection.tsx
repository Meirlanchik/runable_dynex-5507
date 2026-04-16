import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "./theme-provider";

import imgGuarantee from "../assets/benefit-guarantee.png";
import imgService    from "../assets/benefit-service.png";
import imgTech       from "../assets/benefit-tech.png";
import imgQuality    from "../assets/benefit-quality.png";
import imgPrice      from "../assets/benefit-price.png";
import imgClients    from "../assets/benefit-clients.png";

const benefits = [
  { img: imgGuarantee, title: "Гарантия 1 год",    description: "Полная гарантия на все товары Dynex. Любая неисправность — устраняем бесплатно." },
  { img: imgService,   title: "Сервис 5 лет",      description: "Расширенная программа технического обслуживания — ваша техника работает идеально." },
  { img: imgTech,      title: "Лучшие технологии", description: "Передовые разработки мировых инженерных лабораторий в каждом продукте." },
  { img: imgQuality,   title: "Премиум качество",  description: "Каждое устройство проходит 47-этапный контроль качества до поступления в продажу." },
  { img: imgPrice,     title: "Доступные цены",    description: "Прямые поставки без посредников — лучшие цены на рынке." },
  { img: imgClients,   title: "20 000+ клиентов",  description: "Более двадцати тысяч семей уже оценили комфорт и качество продуктов Dynex." },
];

function BenefitCard({ benefit, index }: { benefit: typeof benefits[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: "relative",
        borderRadius: "18px",
        overflow: "hidden",
        aspectRatio: "4/3",
        cursor: "default",
        boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
      }}
    >
      {/* Фото */}
      <img
        src={benefit.img}
        alt={benefit.title}
        style={{
          position: "absolute", inset: 0,
          width: "100%", height: "100%", objectFit: "cover",
          filter: "brightness(0.55)",
        }}
      />

      {/* Затемнение по центру */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at center, rgba(3,6,18,0.35) 0%, rgba(3,6,18,0.65) 100%)",
      }} />

      {/* Текст по центру */}
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "24px 28px",
        textAlign: "center",
      }}>
        <h3 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(18px, 1.8vw, 23px)", fontWeight: 500,
          color: "#fff",
          lineHeight: 1.2, letterSpacing: "0.01em",
          margin: "0 0 10px",
          textShadow: "0 2px 12px rgba(0,0,0,0.5)",
        }}>{benefit.title}</h3>

        <p style={{
          fontFamily: "'Jost', sans-serif", fontSize: "12.5px", fontWeight: 300,
          lineHeight: 1.65, color: "rgba(210,225,255,0.78)",
          margin: 0,
          textShadow: "0 1px 6px rgba(0,0,0,0.4)",
        }}>{benefit.description}</p>
      </div>
    </motion.div>
  );
}

export default function BenefitsSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section style={{ position: "relative", padding: "96px 24px", overflow: "hidden" }}>
      {/* Фоновый блоб */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: isDark
          ? "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(26,79,216,0.07) 0%, transparent 70%)"
          : "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(26,79,216,0.04) 0%, transparent 70%)",
      }} />

      <div style={{ maxWidth: "1080px", margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div ref={headerRef} style={{ textAlign: "center", marginBottom: "64px" }}>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 400,
              letterSpacing: "0.35em", textTransform: "uppercase",
              color: isDark ? "#4a9eff" : "#1a4fd8", marginBottom: "12px",
            }}
          >Наши преимущества</motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.07, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 300,
              color: isDark ? "#e8edf8" : "#0a0e1a",
              lineHeight: 1.1, margin: 0,
            }}
          >
            Выбирая нас,<br />
            <span className="gradient-text" style={{ fontStyle: "italic" }}>вы получаете</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="benefits-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
        }}>
          {benefits.map((b, i) => (
            <BenefitCard key={b.title} benefit={b} index={i} />
          ))}
        </div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            marginTop: "48px", padding: "32px 40px", borderRadius: "18px",
            textAlign: "center",
            background: isDark
              ? "linear-gradient(135deg, rgba(26,79,216,0.1), rgba(74,158,255,0.06), rgba(26,79,216,0.1))"
              : "linear-gradient(135deg, rgba(26,79,216,0.06), rgba(74,158,255,0.04), rgba(26,79,216,0.06))",
            border: isDark ? "1px solid rgba(74,158,255,0.12)" : "1px solid rgba(26,79,216,0.1)",
          }}
        >
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(20px, 3.5vw, 38px)", fontWeight: 300,
            color: isDark ? "#e8edf8" : "#0a0e1a",
            lineHeight: 1.4, margin: 0,
          }}>
            Более{" "}
            <span className="gradient-text" style={{ fontWeight: 600, fontStyle: "italic" }}>20 000</span>
            {" "}довольных клиентов за полтора года —<br />
            <span style={{
              fontStyle: "italic",
              color: isDark ? "rgba(143,163,199,0.6)" : "rgba(74,96,128,0.6)",
              fontSize: "0.72em",
            }}>это не маркетинг, это доверие людей</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
