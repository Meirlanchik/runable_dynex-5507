import { useState } from "react";
import { useTheme } from "./theme-provider";
import { ChevronDown, ChevronUp, ShoppingBag, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [showInstructions, setShowInstructions] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);

  const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
  const images = product.images ?? [];

  const prev = () => setImgIndex(i => (i - 1 + images.length) % images.length);
  const next = () => setImgIndex(i => (i + 1) % images.length);

  const handleOrder = () => {
    setOrdered(true);
    setTimeout(() => setOrdered(false), 2500);
  };

  return (
    <div
      className="product-card flex flex-col h-full"
      style={{
        background: isDark
          ? "linear-gradient(145deg, rgba(17,24,39,0.85), rgba(13,27,75,0.4))"
          : "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(232,237,248,0.6))",
        border: isDark
          ? "1px solid rgba(74,158,255,0.12)"
          : "1px solid rgba(26,79,216,0.12)",
        borderRadius: "16px",
        overflow: "hidden",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        boxShadow: isDark
          ? "0 8px 32px rgba(0,0,0,0.4)"
          : "0 4px 24px rgba(26,79,216,0.08)",
      }}
    >
      {/* Image gallery */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "1/1", flexShrink: 0, background: isDark ? "rgba(17,24,39,0.5)" : "#f8f9fc" }}>
        <img
          src={images[imgIndex]}
          alt={product.name}
          className="w-full h-full object-contain transition-opacity duration-300"
          style={{ padding: "12px" }}
        />

        {/* Nav arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-200"
              style={{
                width: "30px", height: "30px", borderRadius: "8px",
                background: isDark ? "rgba(10,14,26,0.6)" : "rgba(255,255,255,0.8)",
                border: isDark ? "1px solid rgba(74,158,255,0.2)" : "1px solid rgba(26,79,216,0.15)",
                color: isDark ? "#4a9eff" : "#1a4fd8",
                cursor: "pointer",
              }}
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-200"
              style={{
                width: "30px", height: "30px", borderRadius: "8px",
                background: isDark ? "rgba(10,14,26,0.6)" : "rgba(255,255,255,0.8)",
                border: isDark ? "1px solid rgba(74,158,255,0.2)" : "1px solid rgba(26,79,216,0.15)",
                color: isDark ? "#4a9eff" : "#1a4fd8",
                cursor: "pointer",
              }}
            >
              <ChevronRight size={14} />
            </button>
          </>
        )}

        {/* Dot indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setImgIndex(i)}
                style={{
                  width: i === imgIndex ? "16px" : "6px",
                  height: "6px",
                  borderRadius: "3px",
                  background: i === imgIndex
                    ? (isDark ? "#4a9eff" : "#1a4fd8")
                    : (isDark ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.2)"),
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  padding: 0,
                }}
              />
            ))}
          </div>
        )}

        {/* Badges */}
        {product.badge && (
          <div className="absolute top-3 left-3"
            style={{
              background: "linear-gradient(135deg, #1a4fd8, #2563eb)",
              color: "#fff",
              fontFamily: "'Jost', sans-serif",
              fontSize: "10px", fontWeight: 500,
              letterSpacing: "0.12em", textTransform: "uppercase",
              padding: "4px 10px", borderRadius: "6px",
            }}
          >{product.badge}</div>
        )}
        <div className="absolute top-3 right-3"
          style={{
            background: "rgba(220,38,38,0.9)",
            color: "#fff",
            fontFamily: "'Jost', sans-serif",
            fontSize: "11px", fontWeight: 600,
            padding: "4px 10px", borderRadius: "6px",
          }}
        >-{discount}%</div>
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex gap-2 px-4 pt-3 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setImgIndex(i)}
              style={{
                width: "44px", height: "44px", flexShrink: 0,
                borderRadius: "8px", overflow: "hidden", padding: "3px",
                background: isDark ? "rgba(255,255,255,0.04)" : "rgba(26,79,216,0.04)",
                border: i === imgIndex
                  ? `1.5px solid ${isDark ? "#4a9eff" : "#1a4fd8"}`
                  : `1px solid ${isDark ? "rgba(74,158,255,0.1)" : "rgba(26,79,216,0.1)"}`,
                cursor: "pointer",
                transition: "border-color 0.2s",
              }}
            >
              <img src={img} alt="" className="w-full h-full object-contain" />
            </button>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-4">
        {/* Category */}
        <div style={{
          display: "inline-block",
          fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400,
          letterSpacing: "0.15em", textTransform: "uppercase",
          color: isDark ? "#4a9eff" : "#1a4fd8",
        }}>{product.category}</div>

        {/* Name */}
        <h3 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(20px, 2.5vw, 26px)", fontWeight: 500,
          letterSpacing: "0.02em",
          color: isDark ? "#e8edf8" : "#0a0e1a",
          lineHeight: 1.2, marginTop: "-8px",
        }}>{product.name}</h3>

        {/* Description */}
        <p style={{
          fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 300,
          lineHeight: 1.65, color: isDark ? "#8fa3c7" : "#4a6080",
        }}>{product.description}</p>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-2" style={{
          borderTop: isDark ? "1px solid rgba(74,158,255,0.08)" : "1px solid rgba(26,79,216,0.08)",
          paddingTop: "14px",
        }}>
          {product.specs.map((spec) => (
            <div key={spec.label}>
              <div style={{
                fontFamily: "'Jost', sans-serif", fontSize: "9px", fontWeight: 400,
                letterSpacing: "0.15em", textTransform: "uppercase",
                color: isDark ? "#4a9eff" : "#1a4fd8", marginBottom: "2px",
              }}>{spec.label}</div>
              <div style={{
                fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 400,
                color: isDark ? "#e8edf8" : "#0a0e1a",
              }}>{spec.value}</div>
            </div>
          ))}
        </div>

        {/* Price */}
        <div className="flex items-end gap-3 flex-wrap">
          <div className="gradient-text" style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(26px, 3.5vw, 34px)", fontWeight: 600, lineHeight: 1,
          }}>
            {product.price.toLocaleString("ru-RU")} ₸
          </div>
          <div style={{
            fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 300,
            color: isDark ? "rgba(139,155,175,0.6)" : "rgba(74,96,128,0.5)",
            textDecoration: "line-through", marginBottom: "3px",
          }}>
            {product.oldPrice.toLocaleString("ru-RU")} ₸
          </div>
        </div>

        {/* Installment */}
        {product.installment && (
          <div style={{
            fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 300,
            color: isDark ? "#8fa3c7" : "#4a6080",
            background: isDark ? "rgba(74,158,255,0.06)" : "rgba(26,79,216,0.05)",
            border: isDark ? "1px solid rgba(74,158,255,0.1)" : "1px solid rgba(26,79,216,0.1)",
            borderRadius: "7px", padding: "7px 12px",
            marginTop: "-8px",
          }}>
            или {product.installment}
          </div>
        )}

        {/* Instructions toggle */}
        <button
          onClick={() => setShowInstructions(!showInstructions)}
          className="flex items-center gap-2 transition-all duration-200"
          style={{
            fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 400,
            letterSpacing: "0.12em", textTransform: "uppercase",
            color: isDark ? "#4a9eff" : "#1a4fd8",
            background: "transparent", border: "none", padding: "0", cursor: "pointer", opacity: 0.8,
          }}
        >
          <BookOpen size={13} />
          {showInstructions ? "Скрыть инструкцию" : "Инструкция по применению"}
          {showInstructions ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>

        {showInstructions && (
          <div style={{
            background: isDark ? "rgba(26,79,216,0.06)" : "rgba(26,79,216,0.04)",
            border: isDark ? "1px solid rgba(74,158,255,0.1)" : "1px solid rgba(26,79,216,0.1)",
            borderRadius: "8px", padding: "14px",
          }}>
            <ol className="flex flex-col gap-2">
              {product.instructions.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span style={{
                    fontFamily: "'Cormorant Garamond', serif", fontSize: "14px", fontWeight: 600,
                    color: isDark ? "#4a9eff" : "#1a4fd8", flexShrink: 0, lineHeight: "1.5",
                  }}>{i + 1}.</span>
                  <span style={{
                    fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 300,
                    lineHeight: 1.6, color: isDark ? "#8fa3c7" : "#4a6080",
                  }}>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* CTA */}
        <button
          onClick={handleOrder}
          className="w-full flex items-center justify-center gap-2 transition-all duration-300 mt-auto"
          style={{
            fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 500,
            letterSpacing: "0.18em", textTransform: "uppercase",
            padding: "14px 24px",
            background: ordered
              ? "linear-gradient(135deg, #16a34a, #15803d)"
              : "linear-gradient(135deg, #1a4fd8, #2563eb)",
            color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer",
            boxShadow: ordered
              ? "0 4px 20px rgba(22,163,74,0.3)"
              : isDark ? "0 4px 20px rgba(26,79,216,0.35)" : "0 4px 16px rgba(26,79,216,0.25)",
          }}
          onMouseEnter={e => { (e.currentTarget).style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { (e.currentTarget).style.transform = "translateY(0)"; }}
        >
          <ShoppingBag size={14} />
          {ordered ? "Заявка принята!" : "Оформить в 1 клик"}
        </button>
      </div>
    </div>
  );
}
