import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useTheme } from "./theme-provider";
import { Search, Sun, Moon, Menu, X, ArrowRight } from "lucide-react";
import { products } from "../data/products";
import AnimatedLogo from "./AnimatedLogo";

const navLinks = [
  { label: "Главная", href: "/" },
  { label: "Каталог", href: "/products" },
  { label: "О нас", href: "/about" },
  { label: "Контакты", href: "/contact" },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const [location, navigate] = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Живые подсказки
  const suggestions = searchQuery.trim().length > 0
    ? products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.fullDescription.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 4)
    : [];

  const handleSearch = () => {
    const q = searchQuery.trim();
    if (!q) return;
    navigate(`/products?q=${encodeURIComponent(q)}`);
    setSearchOpen(false);
    setSearchQuery("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
    if (e.key === "Escape") { setSearchOpen(false); setSearchQuery(""); }
  };

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 50);
  }, [searchOpen]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: isDark ? "rgba(10, 14, 26, 0.85)" : "rgba(244, 246, 251, 0.9)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: isDark
          ? "1px solid rgba(74, 158, 255, 0.1)"
          : "1px solid rgba(26, 79, 216, 0.12)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Logo */}
        <AnimatedLogo />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = location === link.href;
            return (
              <Link key={link.href} href={link.href}>
                <span
                  className="dynex-nav-item"
                  data-active={isActive ? "true" : "false"}
                  data-theme={isDark ? "dark" : "light"}
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "13px", fontWeight: 400,
                    letterSpacing: "0.12em", textTransform: "uppercase",
                    cursor: "pointer",
                    display: "inline-block",
                    position: "relative",
                    padding: "6px 14px",
                    borderRadius: "8px",
                    color: isActive
                      ? isDark ? "#7ab4ff" : "#1a4fd8"
                      : isDark ? "rgba(232, 237, 248, 0.6)" : "rgba(10, 14, 26, 0.55)",
                    background: isActive
                      ? isDark ? "rgba(74,158,255,0.1)" : "rgba(26,79,216,0.07)"
                      : "transparent",
                    boxShadow: isActive
                      ? isDark ? "0 0 0 1px rgba(74,158,255,0.18), inset 0 0 12px rgba(74,158,255,0.06)" : "0 0 0 1px rgba(26,79,216,0.12)"
                      : "none",
                    transition: "color 0.22s ease, background 0.22s ease, box-shadow 0.22s ease, transform 0.18s ease",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    if (el.dataset.active !== "true") {
                      el.style.color = isDark ? "rgba(232,237,248,0.95)" : "rgba(10,14,26,0.9)";
                      el.style.background = isDark ? "rgba(255,255,255,0.05)" : "rgba(26,79,216,0.05)";
                      el.style.boxShadow = isDark
                        ? "0 0 0 1px rgba(74,158,255,0.1)"
                        : "0 0 0 1px rgba(26,79,216,0.08)";
                      el.style.transform = "translateY(-1px)";
                    } else {
                      el.style.transform = "translateY(-1px)";
                      el.style.boxShadow = isDark
                        ? "0 0 0 1px rgba(74,158,255,0.28), inset 0 0 16px rgba(74,158,255,0.1), 0 4px 16px rgba(74,158,255,0.15)"
                        : "0 0 0 1px rgba(26,79,216,0.2), 0 4px 12px rgba(26,79,216,0.1)";
                    }
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    const active = el.dataset.active === "true";
                    el.style.color = active
                      ? isDark ? "#7ab4ff" : "#1a4fd8"
                      : isDark ? "rgba(232,237,248,0.6)" : "rgba(10,14,26,0.55)";
                    el.style.background = active
                      ? isDark ? "rgba(74,158,255,0.1)" : "rgba(26,79,216,0.07)"
                      : "transparent";
                    el.style.boxShadow = active
                      ? isDark ? "0 0 0 1px rgba(74,158,255,0.18), inset 0 0 12px rgba(74,158,255,0.06)" : "0 0 0 1px rgba(26,79,216,0.12)"
                      : "none";
                    el.style.transform = "translateY(0)";
                  }}
                >
                  {link.label}
                  {/* Active indicator dot */}
                  {isActive && (
                    <span style={{
                      position: "absolute",
                      bottom: "3px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "3px",
                      height: "3px",
                      borderRadius: "50%",
                      background: isDark ? "#4a9eff" : "#1a4fd8",
                      boxShadow: isDark ? "0 0 6px rgba(74,158,255,0.8)" : "0 0 4px rgba(26,79,216,0.5)",
                      display: "block",
                    }} />
                  )}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              {searchOpen && (
                <div style={{ position: "relative" }}>
                  <input
                    ref={inputRef}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Поиск товаров..."
                    style={{
                      width: "200px",
                      background: isDark ? "rgba(255,255,255,0.05)" : "rgba(26,79,216,0.04)",
                      border: isDark ? "1px solid rgba(74,158,255,0.25)" : "1px solid rgba(26,79,216,0.2)",
                      borderRadius: "8px",
                      color: isDark ? "#e8edf8" : "#0a0e1a",
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "13px",
                      padding: "6px 32px 6px 12px",
                      outline: "none",
                      letterSpacing: "0.03em",
                    }}
                  />
                  {searchQuery && (
                    <button
                      onClick={handleSearch}
                      style={{
                        position: "absolute", right: "8px", top: "50%",
                        transform: "translateY(-50%)",
                        background: "none", border: "none", cursor: "pointer",
                        color: isDark ? "#4a9eff" : "#1a4fd8", padding: 0,
                        display: "flex", alignItems: "center",
                      }}
                    >
                      <ArrowRight size={13} strokeWidth={2} />
                    </button>
                  )}
                </div>
              )}
              <button
                onClick={() => { setSearchOpen(!searchOpen); if (searchOpen) setSearchQuery(""); }}
                style={{
                  color: isDark ? "#8fa3c7" : "#4a6080",
                  background: "transparent", border: "none",
                  cursor: "pointer", padding: "8px", borderRadius: "8px",
                  display: "flex", alignItems: "center",
                }}
              >
                {searchOpen ? <X size={16} /> : <Search size={16} />}
              </button>
            </div>

            {/* Живые подсказки */}
            {searchOpen && suggestions.length > 0 && (
              <div style={{
                position: "absolute", top: "calc(100% + 8px)", right: 0,
                width: "280px",
                background: isDark ? "rgba(10,14,26,0.97)" : "rgba(255,255,255,0.98)",
                border: isDark ? "1px solid rgba(74,158,255,0.15)" : "1px solid rgba(26,79,216,0.12)",
                borderRadius: "12px",
                boxShadow: isDark ? "0 16px 48px rgba(0,0,0,0.6)" : "0 16px 48px rgba(26,79,216,0.12)",
                backdropFilter: "blur(20px)",
                overflow: "hidden",
                zIndex: 100,
              }}>
                {suggestions.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => { navigate(`/products/${p.slug}`); setSearchOpen(false); setSearchQuery(""); }}
                    style={{
                      display: "flex", alignItems: "center", gap: "12px",
                      padding: "10px 14px", cursor: "pointer",
                      borderBottom: isDark ? "1px solid rgba(255,255,255,0.04)" : "1px solid rgba(0,0,0,0.04)",
                      transition: "background 0.15s ease",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = isDark ? "rgba(74,158,255,0.07)" : "rgba(26,79,216,0.05)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                  >
                    <img src={p.images[0]} alt="" style={{
                      width: "36px", height: "36px", objectFit: "cover",
                      borderRadius: "6px", flexShrink: 0,
                      background: isDark ? "#0d1525" : "#eef1ff",
                    }} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{
                        fontFamily: "'Jost', sans-serif", fontSize: "12px", fontWeight: 400,
                        color: isDark ? "#dde5f4" : "#0c1222",
                        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                      }}>{p.name}</div>
                      <div style={{
                        fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 300,
                        color: isDark ? "rgba(74,158,255,0.6)" : "rgba(26,79,216,0.55)",
                      }}>{p.price.toLocaleString("ru-RU")} ₸</div>
                    </div>
                  </div>
                ))}
                <div
                  onClick={handleSearch}
                  style={{
                    padding: "10px 14px", cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
                    fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 400,
                    letterSpacing: "0.1em", textTransform: "uppercase",
                    color: isDark ? "rgba(74,158,255,0.7)" : "rgba(26,79,216,0.65)",
                    transition: "background 0.15s ease",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = isDark ? "rgba(74,158,255,0.07)" : "rgba(26,79,216,0.05)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                >
                  Показать все результаты <ArrowRight size={11} />
                </div>
              </div>
            )}
          </div>

          {/* Theme toggle */}
          <button
            onClick={(e) => {
              const rect = (e.currentTarget as HTMLButtonElement).getBoundingClientRect();
              toggleTheme(rect.left + rect.width / 2, rect.top + rect.height / 2);
            }}
            style={{
              color: isDark ? "#8fa3c7" : "#4a6080",
              background: isDark ? "rgba(74, 158, 255, 0.08)" : "rgba(26, 79, 216, 0.08)",
              border: isDark ? "1px solid rgba(74, 158, 255, 0.15)" : "1px solid rgba(26, 79, 216, 0.15)",
              padding: "7px", borderRadius: "8px", cursor: "pointer",
              display: "flex", alignItems: "center",
              transition: "all 0.2s ease",
            }}
            title={isDark ? "Светлая тема" : "Тёмная тема"}
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ color: isDark ? "#8fa3c7" : "#4a6080", background: "none", border: "none", cursor: "pointer", padding: "8px" }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 py-4 flex flex-col gap-4"
          style={{
            background: isDark ? "rgba(10, 14, 26, 0.98)" : "rgba(244, 246, 251, 0.98)",
            borderTop: isDark ? "1px solid rgba(74, 158, 255, 0.1)" : "1px solid rgba(26, 79, 216, 0.1)",
          }}
        >
          {/* Mobile search */}
          <div style={{ display: "flex", gap: "8px" }}>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { handleSearch(); setMenuOpen(false); } }}
              placeholder="Поиск..."
              style={{
                flex: 1,
                background: isDark ? "rgba(255,255,255,0.05)" : "rgba(26,79,216,0.04)",
                border: isDark ? "1px solid rgba(74,158,255,0.2)" : "1px solid rgba(26,79,216,0.15)",
                borderRadius: "8px", padding: "8px 12px", outline: "none",
                color: isDark ? "#e8edf8" : "#0a0e1a",
                fontFamily: "'Jost', sans-serif", fontSize: "13px",
              }}
            />
            <button onClick={() => { handleSearch(); setMenuOpen(false); }} style={{
              background: "linear-gradient(135deg, #1a4fd8, #2563eb)",
              border: "none", borderRadius: "8px", padding: "8px 14px",
              color: "#fff", cursor: "pointer",
            }}>
              <Search size={14} />
            </button>
          </div>

          {navLinks.map((link) => {
            const isActive = location === link.href;
            return (
              <Link key={link.href} href={link.href}>
                <span
                  onClick={() => setMenuOpen(false)}
                  className="block cursor-pointer"
                  style={{
                    fontFamily: "'Jost', sans-serif", fontSize: "14px", fontWeight: 400,
                    letterSpacing: "0.1em", textTransform: "uppercase",
                    display: "flex", alignItems: "center", gap: "10px",
                    padding: "10px 14px", borderRadius: "10px",
                    color: isActive
                      ? isDark ? "#7ab4ff" : "#1a4fd8"
                      : isDark ? "rgba(232, 237, 248, 0.75)" : "rgba(10, 14, 26, 0.65)",
                    background: isActive
                      ? isDark ? "rgba(74,158,255,0.1)" : "rgba(26,79,216,0.07)"
                      : "transparent",
                    boxShadow: isActive
                      ? isDark ? "0 0 0 1px rgba(74,158,255,0.15)" : "0 0 0 1px rgba(26,79,216,0.1)"
                      : "none",
                    transition: "all 0.2s ease",
                  }}
                >
                  {isActive && (
                    <span style={{
                      width: "3px", height: "16px", borderRadius: "2px",
                      background: isDark ? "#4a9eff" : "#1a4fd8",
                      boxShadow: isDark ? "0 0 8px rgba(74,158,255,0.7)" : "none",
                      flexShrink: 0,
                    }} />
                  )}
                  {link.label}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
