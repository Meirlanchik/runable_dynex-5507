import { useState, useEffect, useRef } from "react";
import { useParams, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Star, ShoppingBag, ChevronLeft, ChevronRight, Check, BookOpen, ChevronDown, ArrowRight } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useTheme } from "../components/theme-provider";
import { products } from "../data/products";

function StarRow() {
  return (
    <div style={{ display: "flex", gap: "3px" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={12} fill="#f59e0b" color="#f59e0b" strokeWidth={1.5} />
      ))}
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [, navigate] = useLocation();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const productIndex = products.findIndex(p => p.slug === slug);
  const product = products[productIndex];

  const [imgIndex, setImgIndex] = useState(0);
  const [ordered, setOrdered] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Scroll to top on mount
  useEffect(() => { window.scrollTo({ top: 0 }); }, [slug]);

  // Reset img on product change
  useEffect(() => { setImgIndex(0); }, [slug]);

  // Auto-advance images
  useEffect(() => {
    if (!product) return;
    autoRef.current = setInterval(() => {
      setImgIndex(i => (i + 1) % product.images.length);
    }, 3500);
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, [slug, product]);

  const resetAuto = () => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setImgIndex(i => (i + 1) % (product?.images.length ?? 1));
    }, 3500);
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Header />
        <p style={{ fontFamily: "'Jost', sans-serif", color: isDark ? "#8fa3c7" : "#4a6080" }}>Товар не найден</p>
      </div>
    );
  }

  const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
  const images = product.images ?? [];
  const nextProduct = products[(productIndex + 1) % products.length];

  const prev = () => { setImgIndex(i => (i - 1 + images.length) % images.length); resetAuto(); };
  const next = () => { setImgIndex(i => (i + 1) % images.length); resetAuto(); };
  const pick = (i: number) => { setImgIndex(i); resetAuto(); };

  const handleOrder = () => {
    setOrdered(true);
    setTimeout(() => setOrdered(false), 2500);
  };

  const handleBack = () => {
    const saved = sessionStorage.getItem("scrollY");
    const from = sessionStorage.getItem("scrollFrom") || "/";
    navigate(from);
    if (saved) {
      setTimeout(() => window.scrollTo({ top: parseInt(saved), behavior: "instant" }), 60);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: isDark ? "#070b17" : "#f4f6fc" }}>
      <Header />

      <main style={{ paddingTop: "96px", paddingBottom: "80px" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>

          {/* Back */}
          <motion.button
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            onClick={handleBack}
            style={{
              display: "inline-flex", alignItems: "center", gap: "7px",
              fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 300,
              letterSpacing: "0.12em", textTransform: "uppercase",
              color: isDark ? "rgba(143,163,199,0.55)" : "rgba(74,96,128,0.55)",
              background: "transparent", border: "none", cursor: "pointer",
              marginBottom: "40px", padding: 0,
              transition: "color 0.2s ease",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = isDark ? "rgba(200,220,255,0.8)" : "rgba(10,20,60,0.7)")}
            onMouseLeave={e => (e.currentTarget.style.color = isDark ? "rgba(143,163,199,0.55)" : "rgba(74,96,128,0.55)")}
          >
            <ArrowLeft size={13} />
            Назад
          </motion.button>

          {/* Layout */}
          <div className="product-detail-grid" style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: "52px", alignItems: "start",
          }}>

            {/* LEFT — Images */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Main image */}
              <div style={{
                position: "relative", borderRadius: "18px", overflow: "hidden",
                aspectRatio: "1/1",
                background: isDark ? "hsl(222 42% 8%)" : "#eef1ff",
                border: isDark ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(26,79,216,0.08)",
                marginBottom: "10px",
              }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={imgIndex}
                    src={images[imgIndex]}
                    alt={product.name}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </AnimatePresence>

                {/* Discount badge */}
                <div style={{ position: "absolute", top: "14px", right: "14px" }}>
                  <span style={{
                    fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400,
                    letterSpacing: "0.06em",
                    color: isDark ? "rgba(200,218,255,0.7)" : "rgba(18,40,100,0.62)",
                    background: isDark ? "rgba(255,255,255,0.07)" : "rgba(26,79,216,0.07)",
                    border: isDark ? "1px solid rgba(255,255,255,0.09)" : "1px solid rgba(26,79,216,0.11)",
                    padding: "4px 10px", borderRadius: "20px",
                    backdropFilter: "blur(10px)",
                  }}>−{discount}%</span>
                </div>

                {/* Arrows */}
                {images.length > 1 && (<>
                  <button onClick={prev} style={{
                    position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)",
                    width: "32px", height: "32px", borderRadius: "9px", border: "none",
                    background: isDark ? "rgba(8,12,24,0.65)" : "rgba(255,255,255,0.82)",
                    color: isDark ? "rgba(200,218,255,0.7)" : "rgba(26,79,216,0.7)",
                    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                    backdropFilter: "blur(8px)",
                  }}><ChevronLeft size={15} /></button>
                  <button onClick={next} style={{
                    position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)",
                    width: "32px", height: "32px", borderRadius: "9px", border: "none",
                    background: isDark ? "rgba(8,12,24,0.65)" : "rgba(255,255,255,0.82)",
                    color: isDark ? "rgba(200,218,255,0.7)" : "rgba(26,79,216,0.7)",
                    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                    backdropFilter: "blur(8px)",
                  }}><ChevronRight size={15} /></button>
                </>)}

                {/* Dots */}
                {images.length > 1 && (
                  <div style={{
                    position: "absolute", bottom: "14px", left: 0, right: 0,
                    display: "flex", justifyContent: "center", gap: "5px",
                  }}>
                    {images.map((_, i) => (
                      <button key={i} onClick={() => pick(i)} style={{
                        width: i === imgIndex ? "18px" : "5px", height: "5px",
                        borderRadius: "3px", border: "none", padding: 0, cursor: "pointer",
                        background: i === imgIndex
                          ? (isDark ? "rgba(200,218,255,0.7)" : "rgba(26,79,216,0.5)")
                          : (isDark ? "rgba(255,255,255,0.18)" : "rgba(26,79,216,0.15)"),
                        transition: "all 0.3s ease",
                      }} />
                    ))}
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
                  {images.map((img, i) => (
                    <button key={i} onClick={() => pick(i)} style={{
                      width: "52px", height: "52px", borderRadius: "9px", padding: "3px",
                      background: isDark ? "rgba(255,255,255,0.03)" : "rgba(26,79,216,0.04)",
                      border: i === imgIndex
                        ? `1.5px solid ${isDark ? "rgba(200,218,255,0.4)" : "rgba(26,79,216,0.4)"}`
                        : `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "rgba(26,79,216,0.09)"}`,
                      cursor: "pointer", overflow: "hidden", transition: "border-color 0.2s",
                    }}>
                      <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* RIGHT — Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: "flex", flexDirection: "column", gap: "18px" }}
            >
              {/* Stars */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <StarRow />
                <span style={{
                  fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 300,
                  color: isDark ? "rgba(143,163,199,0.5)" : "rgba(74,96,128,0.5)",
                }}>5.0 · 20K+ клиентов</span>
              </div>

              {/* Name */}
              <h1 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(26px, 3.2vw, 38px)", fontWeight: 400,
                color: isDark ? "#e4ecf8" : "#0a0e1a",
                lineHeight: 1.15, letterSpacing: "0.01em", margin: 0,
              }}>{product.name}</h1>

              {/* Description */}
              <p style={{
                fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 300,
                lineHeight: 1.75, color: isDark ? "rgba(175,198,238,0.68)" : "rgba(18,28,58,0.62)",
                letterSpacing: "0.01em", margin: 0,
              }}>{product.fullDescription}</p>

              {/* Divider */}
              <div style={{ height: "1px", background: isDark ? "linear-gradient(90deg, rgba(255,255,255,0.06), transparent)" : "linear-gradient(90deg, rgba(26,79,216,0.08), transparent)" }} />

              {/* Specs */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px" }}>
                {product.specs.map(spec => (
                  <div key={spec.label}>
                    <div style={{
                      fontFamily: "'Jost', sans-serif", fontSize: "9px", fontWeight: 400,
                      letterSpacing: "0.16em", textTransform: "uppercase",
                      color: isDark ? "rgba(143,163,199,0.45)" : "rgba(74,96,128,0.45)",
                      marginBottom: "2px",
                    }}>{spec.label}</div>
                    <div style={{
                      fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 400,
                      color: isDark ? "#d8e4f4" : "#0c1222",
                    }}>{spec.value}</div>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div style={{ height: "1px", background: isDark ? "linear-gradient(90deg, rgba(255,255,255,0.06), transparent)" : "linear-gradient(90deg, rgba(26,79,216,0.08), transparent)" }} />

              {/* Price */}
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
                <span className="gradient-text" style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(30px, 3.8vw, 40px)", fontWeight: 600, lineHeight: 1,
                }}>{product.price.toLocaleString("ru-RU")} ₸</span>
                <span style={{
                  fontFamily: "'Jost', sans-serif", fontSize: "14px", fontWeight: 300,
                  color: isDark ? "rgba(139,155,175,0.4)" : "rgba(74,96,128,0.38)",
                  textDecoration: "line-through",
                }}>{product.oldPrice.toLocaleString("ru-RU")} ₸</span>
              </div>

              {/* Installment */}
              {product.installment && (
                <div style={{
                  fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 300,
                  color: isDark ? "rgba(175,198,238,0.6)" : "rgba(18,28,58,0.55)",
                  background: isDark ? "rgba(255,255,255,0.04)" : "rgba(26,79,216,0.04)",
                  border: isDark ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(26,79,216,0.08)",
                  borderRadius: "8px", padding: "9px 14px",
                }}>
                  Рассрочка: {product.installment} · Kaspi 0–0–24 · Halyk 0–0–24
                </div>
              )}

              {/* CTA */}
              <button
                onClick={handleOrder}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "9px",
                  fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 400,
                  letterSpacing: "0.2em", textTransform: "uppercase",
                  padding: "15px 28px", borderRadius: "10px", cursor: "pointer",
                  background: ordered
                    ? "linear-gradient(135deg, #16a34a, #15803d)"
                    : isDark ? "rgba(255,255,255,0.07)" : "rgba(26,79,216,0.08)",
                  color: ordered ? "#fff" : isDark ? "rgba(220,232,255,0.82)" : "rgba(18,40,100,0.78)",
                  border: ordered ? "none" : isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(26,79,216,0.14)",
                  boxShadow: ordered ? "0 4px 20px rgba(22,163,74,0.28)" : "none",
                  transition: "all 0.3s ease",
                  backdropFilter: "blur(12px)",
                } as React.CSSProperties}
                onMouseEnter={e => {
                  if (ordered) return;
                  const b = e.currentTarget;
                  b.style.background = isDark ? "rgba(255,255,255,0.1)" : "rgba(26,79,216,0.12)";
                  b.style.borderColor = isDark ? "rgba(255,255,255,0.18)" : "rgba(26,79,216,0.25)";
                }}
                onMouseLeave={e => {
                  if (ordered) return;
                  const b = e.currentTarget;
                  b.style.background = isDark ? "rgba(255,255,255,0.07)" : "rgba(26,79,216,0.08)";
                  b.style.borderColor = isDark ? "rgba(255,255,255,0.1)" : "rgba(26,79,216,0.14)";
                }}
              >
                {ordered ? <Check size={13} /> : <ShoppingBag size={13} />}
                {ordered ? "Заявка принята!" : "Оформить в 1 клик"}
              </button>

              {/* Contacts */}
              <div style={{ display: "flex", gap: "10px" }}>
                <a href="https://wa.me/77068575000" target="_blank" rel="noreferrer" style={{
                  display: "inline-flex", alignItems: "center", gap: "6px",
                  fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 300,
                  letterSpacing: "0.08em",
                  color: isDark ? "rgba(143,163,199,0.55)" : "rgba(74,96,128,0.55)",
                  textDecoration: "none", transition: "color 0.2s",
                }}
                  onMouseEnter={e => (e.currentTarget.style.color = isDark ? "rgba(200,218,255,0.8)" : "rgba(10,20,60,0.75)")}
                  onMouseLeave={e => (e.currentTarget.style.color = isDark ? "rgba(143,163,199,0.55)" : "rgba(74,96,128,0.55)")}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                  WhatsApp
                </a>
                <span style={{ color: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)" }}>·</span>
                <a href="https://www.instagram.com/dynex.kz/" target="_blank" rel="noreferrer" style={{
                  display: "inline-flex", alignItems: "center", gap: "6px",
                  fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 300,
                  letterSpacing: "0.08em",
                  color: isDark ? "rgba(143,163,199,0.55)" : "rgba(74,96,128,0.55)",
                  textDecoration: "none", transition: "color 0.2s",
                }}
                  onMouseEnter={e => (e.currentTarget.style.color = isDark ? "rgba(200,218,255,0.8)" : "rgba(10,20,60,0.75)")}
                  onMouseLeave={e => (e.currentTarget.style.color = isDark ? "rgba(143,163,199,0.55)" : "rgba(74,96,128,0.55)")}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>
                  Instagram
                </a>
              </div>

              {/* Instructions */}
              <div>
                <button
                  onClick={() => setShowInstructions(v => !v)}
                  style={{
                    display: "flex", alignItems: "center", gap: "7px",
                    fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 300,
                    letterSpacing: "0.14em", textTransform: "uppercase",
                    color: isDark ? "rgba(143,163,199,0.5)" : "rgba(74,96,128,0.5)",
                    background: "transparent", border: "none", cursor: "pointer", padding: 0,
                  }}
                >
                  <BookOpen size={12} />
                  Инструкция по применению
                  <motion.span animate={{ rotate: showInstructions ? 180 : 0 }} transition={{ duration: 0.25 }} style={{ display: "flex" }}>
                    <ChevronDown size={12} />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {showInstructions && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <div style={{
                        marginTop: "12px",
                        background: isDark ? "rgba(255,255,255,0.03)" : "rgba(26,79,216,0.03)",
                        border: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(26,79,216,0.08)",
                        borderRadius: "10px", padding: "14px 16px",
                        display: "flex", flexDirection: "column", gap: "9px",
                      }}>
                        {product.instructions.map((step, i) => (
                          <div key={i} style={{ display: "flex", gap: "10px" }}>
                            <span style={{
                              fontFamily: "'Cormorant Garamond', serif", fontSize: "14px", fontWeight: 500,
                              color: isDark ? "rgba(143,163,199,0.5)" : "rgba(74,96,128,0.5)",
                              flexShrink: 0, lineHeight: "1.5", minWidth: "14px",
                            }}>{i + 1}.</span>
                            <span style={{
                              fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 300,
                              lineHeight: 1.65, color: isDark ? "rgba(175,198,238,0.65)" : "rgba(18,28,58,0.6)",
                            }}>{step}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Next product */}
          {nextProduct && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ marginTop: "80px" }}
            >
              <div style={{
                height: "1px", marginBottom: "40px",
                background: isDark
                  ? "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)"
                  : "linear-gradient(90deg, transparent, rgba(26,79,216,0.08), transparent)",
              }} />
              <p style={{
                fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 300,
                letterSpacing: "0.22em", textTransform: "uppercase",
                color: isDark ? "rgba(143,163,199,0.4)" : "rgba(74,96,128,0.4)",
                marginBottom: "16px",
              }}>Следующий товар</p>

              <div
                onClick={() => navigate(`/products/${nextProduct.slug}`)}
                style={{
                  display: "flex", alignItems: "center", gap: "20px", cursor: "pointer",
                  padding: "16px 20px", borderRadius: "14px",
                  border: isDark ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(26,79,216,0.07)",
                  background: isDark ? "rgba(255,255,255,0.02)" : "rgba(26,79,216,0.02)",
                  transition: "border-color 0.25s, background 0.25s",
                  maxWidth: "420px",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = isDark ? "rgba(255,255,255,0.1)" : "rgba(26,79,216,0.14)";
                  el.style.background = isDark ? "rgba(255,255,255,0.04)" : "rgba(26,79,216,0.04)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = isDark ? "rgba(255,255,255,0.05)" : "rgba(26,79,216,0.07)";
                  el.style.background = isDark ? "rgba(255,255,255,0.02)" : "rgba(26,79,216,0.02)";
                }}
              >
                <div style={{
                  width: "56px", height: "56px", borderRadius: "10px", flexShrink: 0,
                  background: isDark ? "rgba(255,255,255,0.04)" : "rgba(26,79,216,0.05)",
                  overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <img src={nextProduct.images[0]} alt="" style={{ width: "100%", height: "100%", objectFit: "contain", padding: "6px" }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "17px", fontWeight: 400,
                    color: isDark ? "#d8e4f4" : "#0c1222",
                    lineHeight: 1.2,
                  }}>{nextProduct.name}</div>
                  <div style={{
                    fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 300,
                    color: isDark ? "rgba(143,163,199,0.5)" : "rgba(74,96,128,0.5)",
                    marginTop: "3px",
                  }}>{nextProduct.price.toLocaleString("ru-RU")} ₸</div>
                </div>
                <ArrowRight size={15} color={isDark ? "rgba(200,218,255,0.3)" : "rgba(26,79,216,0.3)"} />
              </div>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
