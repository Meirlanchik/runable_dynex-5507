import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useTheme } from "./theme-provider";

interface Review {
  name: string;
  city: string;
  product: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div style={{ display: "flex", gap: "3px" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={10}
          fill={i < rating ? "#f59e0b" : "transparent"}
          color={i < rating ? "#f59e0b" : "#3a5070"}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export default function ReviewCard({ review, index }: { review: Review; index: number }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({ x: -(ny - 0.5) * 14, y: (nx - 0.5) * 14 });
    setGlowPos({ x: nx * 100, y: ny * 100 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: "800px" }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setGlowPos({ x: 50, y: 50 }); setHovered(false); }}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          scale: hovered ? 1.04 : 1,
        }}
        transition={{ type: "spring", stiffness: 280, damping: 22, mass: 0.5 }}
        style={{
          position: "relative",
          borderRadius: "20px",
          overflow: "hidden",
          cursor: "default",
          transformStyle: "preserve-3d",
          aspectRatio: "1 / 1",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "20px",
          background: isDark
            ? "linear-gradient(150deg, hsl(222 42% 9% / 1) 0%, hsl(220 38% 7% / 1) 100%)"
            : "linear-gradient(150deg, rgba(248,250,255,1) 0%, rgba(234,239,255,0.98) 100%)",
          border: hovered
            ? isDark ? "1px solid rgba(74,158,255,0.28)" : "1px solid rgba(26,79,216,0.22)"
            : isDark ? "1px solid rgba(255,255,255,0.04)" : "1px solid rgba(26,79,216,0.07)",
          boxShadow: hovered
            ? isDark
              ? "0 32px 80px rgba(0,0,0,0.85), 0 0 60px rgba(74,158,255,0.18), 0 0 120px rgba(74,158,255,0.07)"
              : "0 28px 60px rgba(26,79,216,0.18), 0 0 40px rgba(26,79,216,0.09)"
            : isDark
              ? "0 4px 24px rgba(0,0,0,0.5)"
              : "0 2px 14px rgba(26,79,216,0.06)",
          transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        {/* Spotlight */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: `radial-gradient(circle 160px at ${glowPos.x}% ${glowPos.y}%, ${
            isDark ? "rgba(74,158,255,0.07)" : "rgba(26,79,216,0.05)"
          } 0%, transparent 70%)`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.2s ease",
        }} />

        {/* Top shimmer */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0,
          height: "1px", pointerEvents: "none",
          background: hovered
            ? `linear-gradient(90deg, transparent 5%, ${isDark ? "rgba(74,158,255,0.35)" : "rgba(26,79,216,0.22)"} ${glowPos.x}%, transparent 95%)`
            : "transparent",
          transition: "background 0.15s ease",
        }} />

        {/* Content wrapper */}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>

          {/* Top: stars */}
          <StarRating rating={review.rating} />

          {/* Middle: text */}
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "clamp(11px, 1.1vw, 13px)",
            fontWeight: 300,
            lineHeight: 1.75,
            color: isDark ? "rgba(200,214,238,0.78)" : "rgba(18,28,58,0.68)",
            letterSpacing: "0.01em",
            margin: "12px 0",
            flex: 1,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 5,
            WebkitBoxOrient: "vertical" as const,
          }}>
            "{review.text}"
          </p>

          {/* Bottom: divider + author */}
          <div>
            <div style={{
              height: "1px",
              marginBottom: "12px",
              background: isDark
                ? "linear-gradient(90deg, transparent, rgba(74,158,255,0.1), transparent)"
                : "linear-gradient(90deg, transparent, rgba(26,79,216,0.09), transparent)",
            }} />
            <div>
              <div style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "12px",
                fontWeight: 500,
                color: isDark ? "#dde5f4" : "#0c1222",
                letterSpacing: "0.01em",
                marginBottom: "3px",
              }}>{review.name}</div>
              <div style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "10px",
                fontWeight: 300,
                letterSpacing: "0.07em",
                color: isDark ? "rgba(74,158,255,0.7)" : "rgba(26,79,216,0.65)",
              }}>{review.product}</div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
