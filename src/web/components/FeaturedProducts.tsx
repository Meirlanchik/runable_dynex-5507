import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "./theme-provider";
import { useLocation, Link } from "wouter";
import { products } from "../data/products";
import { ArrowRight } from "lucide-react";

const homeProducts = [
  { product: products.find(p => p.id === 7)!, imgIndex: 0 },
  { product: products.find(p => p.id === 1)!, imgIndex: 2 },
  { product: products.find(p => p.id === 5)!, imgIndex: 4 },
];

function HomeProductCard({ product, imgIndex, index }: { product: typeof products[0]; imgIndex: number; index: number }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [, navigate] = useLocation();
  const [hovered, setHovered] = useState(false);

  const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
  const img = product.images[imgIndex] ?? product.images[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        onClick={() => { sessionStorage.setItem("scrollY", String(window.scrollY)); sessionStorage.setItem("scrollFrom", "/"); navigate(`/products/${product.slug}`); }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative", borderRadius: "18px", overflow: "hidden",
          cursor: "pointer", display: "flex", flexDirection: "column",
          background: isDark
            ? "linear-gradient(175deg, hsl(222 40% 9%) 0%, hsl(220 36% 7%) 100%)"
            : "linear-gradient(175deg, #fafbff 0%, #eef1ff 100%)",
          border: hovered
            ? isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(26,79,216,0.18)"
            : isDark ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(26,79,216,0.07)",
          boxShadow: hovered
            ? isDark ? "0 20px 56px rgba(0,0,0,0.65)" : "0 16px 48px rgba(26,79,216,0.11)"
            : isDark ? "0 4px 24px rgba(0,0,0,0.4)" : "0 2px 14px rgba(26,79,216,0.05)",
          transform: hovered ? "translateY(-4px)" : "translateY(0)",
          transition: "border-color 0.4s ease, box-shadow 0.45s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {/* Discount */}
        <div style={{ position: "absolute", top: "14px", right: "14px", zIndex: 10 }}>
          <span style={{
            fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400,
            letterSpacing: "0.06em",
            color: isDark ? "rgba(200,218,255,0.65)" : "rgba(18,40,100,0.58)",
            background: isDark ? "rgba(255,255,255,0.07)" : "rgba(26,79,216,0.06)",
            border: isDark ? "1px solid rgba(255,255,255,0.09)" : "1px solid rgba(26,79,216,0.1)",
            padding: "4px 10px", borderRadius: "20px", backdropFilter: "blur(10px)",
          }}>−{discount}%</span>
        </div>

        {/* Image */}
        <div style={{
          width: "100%", aspectRatio: "1/1", flexShrink: 0,
          background: isDark ? "rgba(8,12,24,0.7)" : "#eef1ff",
          overflow: "hidden",
        }}>
          <img src={img} alt={product.name} style={{
            width: "100%", height: "100%", objectFit: "cover",
            transform: hovered ? "scale(1.04)" : "scale(1)",
            transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
          }} />
        </div>

        {/* Info */}
        <div style={{ padding: "18px 20px 22px", display: "flex", flexDirection: "column", flex: 1 }}>

          <h3 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(17px, 1.6vw, 21px)", fontWeight: 500,
            color: isDark ? "#e4ecf8" : "#0a0e1a",
            lineHeight: 1.25, letterSpacing: "0.01em", margin: "0 0 8px",
          }}>{product.name}</h3>

          {/* Hover description */}
          <div style={{
            overflow: "hidden",
            maxHeight: hovered ? "80px" : "0px",
            opacity: hovered ? 1 : 0,
            marginBottom: hovered ? "12px" : "0",
            transition: "max-height 0.5s cubic-bezier(0.16,1,0.3,1), opacity 0.4s ease, margin 0.4s ease",
          }}>
            <p style={{
              fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 300,
              lineHeight: 1.7, color: isDark ? "rgba(170,190,230,0.62)" : "rgba(18,28,58,0.55)",
              margin: 0,
              display: "-webkit-box", WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical" as const, overflow: "hidden",
            }}>{product.description}</p>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "4px", marginTop: "6px",
              fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 400,
              letterSpacing: "0.1em",
              color: isDark ? "rgba(180,210,255,0.75)" : "rgba(26,79,216,0.72)",
              borderBottom: isDark ? "1px solid rgba(180,210,255,0.3)" : "1px solid rgba(26,79,216,0.28)",
              paddingBottom: "1px",
            }}>
              подробнее
              <ArrowRight size={11} strokeWidth={1.5} />
            </span>
          </div>

          <div style={{ flex: 1, minHeight: "10px" }} />

          <div style={{
            height: "1px", marginBottom: "14px",
            background: isDark
              ? "linear-gradient(90deg, rgba(255,255,255,0.06), transparent)"
              : "linear-gradient(90deg, rgba(26,79,216,0.07), transparent)",
          }} />

          {/* Price */}
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "9px" }}>
              <span className="gradient-text" style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(21px, 2vw, 25px)", fontWeight: 600, lineHeight: 1,
              }}>{product.price.toLocaleString("ru-RU")} ₸</span>
              <span style={{
                fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 300,
                color: isDark ? "rgba(139,155,175,0.38)" : "rgba(74,96,128,0.36)",
                textDecoration: "line-through",
              }}>{product.oldPrice.toLocaleString("ru-RU")} ₸</span>
            </div>
            <div style={{
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateX(0)" : "translateX(-4px)",
              transition: "opacity 0.35s ease, transform 0.35s ease",
            }}>
              <ArrowRight size={13} color={isDark ? "rgba(200,218,255,0.3)" : "rgba(26,79,216,0.28)"} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedProducts() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="products" style={{ padding: "96px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Header */}
        <div ref={headerRef} style={{ textAlign: "center", marginBottom: "56px" }}>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 400,
              letterSpacing: "0.35em", textTransform: "uppercase",
              color: isDark ? "#4a9eff" : "#1a4fd8", marginBottom: "12px",
            }}
          >Выбор редакции</motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.07, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(34px, 5vw, 58px)", fontWeight: 300,
              color: isDark ? "#e8edf8" : "#0a0e1a", lineHeight: 1.1, margin: 0,
            }}
          >
            Топ товары{" "}
            <span className="gradient-text" style={{ fontStyle: "italic" }}>со скидкой</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div
          className="featured-grid"
          style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}
        >
          {homeProducts.map(({ product, imgIndex }, i) => (
            <HomeProductCard key={product.id} product={product} imgIndex={imgIndex} index={i} />
          ))}
        </div>

        {/* All products */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: "flex", justifyContent: "center", marginTop: "48px" }}
        >
          <Link href="/products">
            <button
              style={{
                display: "inline-flex", alignItems: "center", gap: "10px",
                fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 400,
                letterSpacing: "0.22em", textTransform: "uppercase",
                padding: "14px 44px", borderRadius: "10px", background: "transparent",
                color: isDark ? "rgba(220,232,255,0.7)" : "rgba(18,40,100,0.68)",
                border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(26,79,216,0.15)",
                cursor: "pointer", transition: "all 0.35s ease",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = isDark ? "rgba(255,255,255,0.2)" : "rgba(26,79,216,0.3)";
                e.currentTarget.style.color = isDark ? "#e8edf8" : "#0a0e1a";
                e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.04)" : "rgba(26,79,216,0.04)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = isDark ? "rgba(255,255,255,0.1)" : "rgba(26,79,216,0.15)";
                e.currentTarget.style.color = isDark ? "rgba(220,232,255,0.7)" : "rgba(18,40,100,0.68)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              Все товары
              <ArrowRight size={13} />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
