import { useState, useEffect, useRef } from "react";
import { useLocation, useSearch } from "wouter";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useTheme } from "../components/theme-provider";
import { products } from "../data/products";
import { ArrowRight, X, Search } from "lucide-react";

const categories = ["Все", ...Array.from(new Set(products.map(p => p.category)))];

function CatalogCard({ product, index }: { product: typeof products[0]; index: number }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [, navigate] = useLocation();
  const [hovered, setHovered] = useState(false);

  const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.07, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        onClick={() => { sessionStorage.setItem("scrollY", String(window.scrollY)); sessionStorage.setItem("scrollFrom", "/products"); navigate(`/products/${product.slug}`); }}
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
          transition: "border-color 0.4s ease, box-shadow 0.4s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
      {/* Discount */}
      <div style={{ position: "absolute", top: "12px", right: "12px", zIndex: 10 }}>
        <span style={{
          fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 400,
          letterSpacing: "0.06em",
          color: isDark ? "rgba(200,218,255,0.65)" : "rgba(18,40,100,0.58)",
          background: isDark ? "rgba(255,255,255,0.07)" : "rgba(26,79,216,0.06)",
          border: isDark ? "1px solid rgba(255,255,255,0.09)" : "1px solid rgba(26,79,216,0.1)",
          padding: "3px 9px", borderRadius: "20px", backdropFilter: "blur(10px)",
        }}>−{discount}%</span>
      </div>

      {/* Image */}
      <div style={{
        width: "100%", aspectRatio: "1/1", flexShrink: 0,
        background: isDark ? "rgba(8,12,24,0.7)" : "#eef1ff",
        overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <img src={product.images[0]} alt={product.name} style={{
          width: "100%", height: "100%", objectFit: "cover",
          transform: hovered ? "scale(1.04)" : "scale(1)",
          transition: "transform 0.55s cubic-bezier(0.16,1,0.3,1)",
        }} />
      </div>

      {/* Info */}
      <div style={{ padding: "18px 20px 22px", display: "flex", flexDirection: "column", flex: 1 }}>
        <h3 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(17px, 1.6vw, 20px)", fontWeight: 500,
          color: isDark ? "#e4ecf8" : "#0a0e1a",
          lineHeight: 1.25, letterSpacing: "0.01em", margin: "0 0 8px",
        }}>{product.name}</h3>

        {/* Description + читать дальше */}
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

        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "10px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "9px" }}>
            <span className="gradient-text" style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(20px, 2vw, 23px)", fontWeight: 600, lineHeight: 1,
            }}>{product.price.toLocaleString("ru-RU")} ₸</span>
            <span style={{
              fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 300,
              color: isDark ? "rgba(139,155,175,0.4)" : "rgba(74,96,128,0.38)",
              textDecoration: "line-through",
            }}>{product.oldPrice.toLocaleString("ru-RU")} ₸</span>
          </div>
          <div style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateX(0)" : "translateX(-4px)",
            transition: "opacity 0.35s ease, transform 0.35s ease",
          }}>
            <ArrowRight size={14} color={isDark ? "rgba(200,218,255,0.35)" : "rgba(26,79,216,0.35)"} />
          </div>
        </div>
      </div>
      </div>
    </motion.div>
  );
}

export default function ProductsPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [activeCategory, setActiveCategory] = useState("Все");
  const [, navigate] = useLocation();
  const search = useSearch();

  // Читаем начальный ?q= из URL (при первом открытии)
  const searchQuery = new URLSearchParams(search).get("q") || "";

  // Local state — realtime поиск
  const [localSearch, setLocalSearch] = useState(searchQuery);

  // Debounced значение для фильтрации
  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(localSearch.trim());
    }, 180);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [localSearch]);

  // Фильтрация: по категории + по поиску (realtime)
  const filtered = products.filter(p => {
    const matchCat = activeCategory === "Все" || p.category === activeCategory;
    const matchQ = !debouncedSearch || [p.name, p.category, p.description, p.fullDescription]
      .some(s => s.toLowerCase().includes(debouncedSearch.toLowerCase()));
    return matchCat && matchQ;
  });

  const clearSearch = () => { setLocalSearch(""); setDebouncedSearch(""); navigate("/products"); };

  return (
    <div className="min-h-screen" style={{ background: isDark ? "#070b17" : "#f4f6fc" }}>
      <Header />

      {/* Header */}
      <section style={{
        paddingTop: "120px", paddingBottom: "56px", textAlign: "center",
        background: isDark
          ? "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(26,79,216,0.12) 0%, transparent 70%)"
          : "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(26,79,216,0.06) 0%, transparent 70%)",
      }}>
        <p style={{
          fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 400,
          letterSpacing: "0.35em", textTransform: "uppercase",
          color: isDark ? "#4a9eff" : "#1a4fd8", marginBottom: "12px",
        }}>Полный ассортимент</p>
        <h1 className="gradient-text" style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(42px, 7vw, 76px)", fontWeight: 300,
          letterSpacing: "0.02em", lineHeight: 1.05, marginBottom: "14px",
        }}>Каталог Dynex</h1>
        <p style={{
          fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 300,
          color: isDark ? "rgba(143,163,199,0.65)" : "rgba(74,96,128,0.65)",
          letterSpacing: "0.04em",
        }}>Вся техника со скидкой — только сейчас</p>
      </section>

      {/* Filter + Search bar */}
      <div style={{
        position: "sticky", top: "64px", zIndex: 40,
        padding: "10px 24px",
        background: isDark ? "rgba(7,11,23,0.92)" : "rgba(244,246,252,0.92)",
        backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
        borderBottom: isDark ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(26,79,216,0.07)",
      }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "10px" }}>

          {/* Строка поиска */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "100%", maxWidth: "440px" }}>
              <Search size={14} style={{
                position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)",
                color: isDark ? "rgba(143,163,199,0.5)" : "rgba(74,96,128,0.5)",
                pointerEvents: "none",
              }} />
              <input
                value={localSearch}
                onChange={e => setLocalSearch(e.target.value)}
                placeholder="Поиск по каталогу..."
                style={{
                  width: "100%",
                  background: isDark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.7)",
                  border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(26,79,216,0.12)",
                  borderRadius: "10px", padding: "8px 36px 8px 38px",
                  outline: "none",
                  color: isDark ? "#e8edf8" : "#0a0e1a",
                  fontFamily: "'Jost', sans-serif", fontSize: "13px",
                  letterSpacing: "0.03em",
                  transition: "border-color 0.2s",
                }}
                onFocus={e => e.currentTarget.style.borderColor = isDark ? "rgba(74,158,255,0.3)" : "rgba(26,79,216,0.3)"}
                onBlur={e => e.currentTarget.style.borderColor = isDark ? "rgba(255,255,255,0.08)" : "rgba(26,79,216,0.12)"}
              />
              {localSearch && (
                <button onClick={() => { setLocalSearch(""); navigate("/products"); }} style={{
                  position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)",
                  background: "none", border: "none", cursor: "pointer", padding: "2px",
                  color: isDark ? "rgba(143,163,199,0.5)" : "rgba(74,96,128,0.5)",
                  display: "flex", alignItems: "center",
                }}>
                  <X size={12} />
                </button>
              )}
            </div>
          </div>

          {/* Категории */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: activeCategory === cat ? 500 : 300,
              letterSpacing: "0.14em", textTransform: "uppercase",
              padding: "6px 16px", borderRadius: "20px", cursor: "pointer",
              transition: "all 0.25s ease",
              background: activeCategory === cat
                ? isDark ? "rgba(255,255,255,0.1)" : "rgba(26,79,216,0.1)"
                : "transparent",
              color: activeCategory === cat
                ? isDark ? "rgba(220,232,255,0.9)" : "rgba(18,40,100,0.85)"
                : isDark ? "rgba(143,163,199,0.5)" : "rgba(74,96,128,0.5)",
              border: activeCategory === cat
                ? isDark ? "1px solid rgba(255,255,255,0.14)" : "1px solid rgba(26,79,216,0.2)"
                : isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(26,79,216,0.08)",
            }}>{cat}</button>
          ))}
          </div>
        </div>
      </div>

      {/* Активный поисковый фильтр */}
      {debouncedSearch && (
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "12px 24px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <span style={{
              fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 300,
              color: isDark ? "rgba(143,163,199,0.7)" : "rgba(74,96,128,0.7)",
              letterSpacing: "0.05em",
            }}>Результаты по запросу:</span>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: isDark ? "rgba(74,158,255,0.1)" : "rgba(26,79,216,0.07)",
              border: isDark ? "1px solid rgba(74,158,255,0.2)" : "1px solid rgba(26,79,216,0.15)",
              borderRadius: "20px", padding: "4px 10px 4px 14px",
            }}>
              <span style={{
                fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 400,
                color: isDark ? "#4a9eff" : "#1a4fd8",
              }}>«{debouncedSearch}»</span>
              <button onClick={clearSearch} style={{
                background: "none", border: "none", cursor: "pointer", padding: "2px",
                color: isDark ? "rgba(74,158,255,0.6)" : "rgba(26,79,216,0.5)",
                display: "flex", alignItems: "center",
                borderRadius: "50%",
                transition: "color 0.15s",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = isDark ? "#4a9eff" : "#1a4fd8")}
                onMouseLeave={e => (e.currentTarget.style.color = isDark ? "rgba(74,158,255,0.6)" : "rgba(26,79,216,0.5)")}
              >
                <X size={12} strokeWidth={2} />
              </button>
            </div>
            <span style={{
              fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 300,
              color: isDark ? "rgba(143,163,199,0.5)" : "rgba(74,96,128,0.5)",
            }}>
              {filtered.length} {filtered.length === 1 ? "товар" : filtered.length < 5 ? "товара" : "товаров"}
            </span>
          </div>
        </div>
      )}

      {/* Grid */}
      <section style={{ padding: "48px 24px 80px" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <div className="featured-grid" style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "18px",
          }}>
            {filtered.map((product, i) => (
              <CatalogCard key={product.id} product={product} index={i} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p style={{
              textAlign: "center", padding: "80px 0",
              fontFamily: "'Cormorant Garamond', serif", fontSize: "22px",
              fontWeight: 300, fontStyle: "italic",
              color: isDark ? "rgba(143,163,199,0.5)" : "rgba(74,96,128,0.5)",
            }}>Товары не найдены</p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
