import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useTheme } from "../components/theme-provider";
import { Phone, Mail, MapPin, MessageCircle, Clock, Send } from "lucide-react";

export default function ContactPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", phone: "", message: "" });
    }, 3000);
  };

  const inputStyle = {
    width: "100%",
    background: isDark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.8)",
    border: isDark ? "1px solid rgba(74,158,255,0.15)" : "1px solid rgba(26,79,216,0.18)",
    borderRadius: "10px",
    padding: "14px 18px",
    color: isDark ? "#e8edf8" : "#0a0e1a",
    fontFamily: "'Jost', sans-serif",
    fontSize: "13px",
    fontWeight: 300,
    outline: "none",
    transition: "border-color 0.2s ease",
  } as React.CSSProperties;

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section
        className="pt-32 pb-16 px-6 text-center"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(26,79,216,0.15) 0%, transparent 70%), #0a0e1a"
            : "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(26,79,216,0.08) 0%, transparent 70%), #f4f6fb",
        }}
      >
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "11px",
            fontWeight: 400,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: isDark ? "#4a9eff" : "#1a4fd8",
            marginBottom: "12px",
          }}
        >
          Связь с нами
        </p>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(44px, 7vw, 80px)",
            fontWeight: 300,
            color: isDark ? "#e8edf8" : "#0a0e1a",
            lineHeight: 1.05,
            marginBottom: "16px",
          }}
        >
          Мы{" "}
          <span className="gradient-text" style={{ fontStyle: "italic" }}>
            всегда рядом
          </span>
        </h1>
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "14px",
            fontWeight: 300,
            color: isDark ? "#8fa3c7" : "#4a6080",
            maxWidth: "460px",
            margin: "0 auto",
          }}
        >
          Есть вопросы о товаре или хотите оформить заказ? Напишите нам — ответим в течение часа.
        </p>
      </section>

      {/* Content */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact info */}
          <div>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(26px, 3.5vw, 38px)",
                fontWeight: 400,
                color: isDark ? "#e8edf8" : "#0a0e1a",
                lineHeight: 1.2,
                marginBottom: "32px",
              }}
            >
              Контактная информация
            </h2>

            <div className="flex flex-col gap-5 mb-10">
              {[
                { icon: Phone, label: "Телефон", value: "+7 (777) 000-00-00", sub: "Звонки Пн–Пт, 9:00–20:00" },
                { icon: MessageCircle, label: "Telegram", value: "@dynex_support", sub: "Ответим быстрее всего" },
                { icon: Mail, label: "Email", value: "info@dynex.kz", sub: "Для деловых вопросов" },
                { icon: MapPin, label: "Адрес", value: "Алматы, Казахстан", sub: "Самовывоз по договорённости" },
                { icon: Clock, label: "Часы работы", value: "Пн–Пт: 9:00–20:00", sub: "Сб–Вс: 10:00–18:00" },
              ].map(({ icon: Icon, label, value, sub }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      background: "linear-gradient(135deg, rgba(26,79,216,0.18), rgba(74,158,255,0.1))",
                      border: isDark ? "1px solid rgba(74,158,255,0.18)" : "1px solid rgba(26,79,216,0.15)",
                      borderRadius: "11px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={17} color={isDark ? "#4a9eff" : "#1a4fd8"} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "10px",
                        fontWeight: 400,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: isDark ? "#4a9eff" : "#1a4fd8",
                        marginBottom: "4px",
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "18px",
                        fontWeight: 500,
                        color: isDark ? "#e8edf8" : "#0a0e1a",
                        lineHeight: 1.2,
                        marginBottom: "3px",
                      }}
                    >
                      {value}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "12px",
                        fontWeight: 300,
                        color: isDark ? "#8fa3c7" : "#4a6080",
                      }}
                    >
                      {sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div
            style={{
              background: isDark
                ? "linear-gradient(145deg, rgba(17,24,39,0.7), rgba(13,27,75,0.3))"
                : "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(232,237,248,0.5))",
              border: isDark
                ? "1px solid rgba(74,158,255,0.12)"
                : "1px solid rgba(26,79,216,0.12)",
              borderRadius: "16px",
              padding: "40px",
              backdropFilter: "blur(16px)",
            }}
          >
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(24px, 3vw, 34px)",
                fontWeight: 400,
                color: isDark ? "#e8edf8" : "#0a0e1a",
                marginBottom: "28px",
              }}
            >
              Написать нам
            </h3>

            {submitted ? (
              <div className="py-12 text-center">
                <div
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "28px",
                    fontWeight: 400,
                    color: isDark ? "#4a9eff" : "#1a4fd8",
                    marginBottom: "12px",
                    fontStyle: "italic",
                  }}
                >
                  Сообщение отправлено!
                </div>
                <p
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "13px",
                    fontWeight: 300,
                    color: isDark ? "#8fa3c7" : "#4a6080",
                  }}
                >
                  Мы ответим в течение часа
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "10px",
                      fontWeight: 400,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: isDark ? "#4a9eff" : "#1a4fd8",
                      display: "block",
                      marginBottom: "8px",
                    }}
                  >
                    Ваше имя
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Введите имя"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "10px",
                      fontWeight: 400,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: isDark ? "#4a9eff" : "#1a4fd8",
                      display: "block",
                      marginBottom: "8px",
                    }}
                  >
                    Телефон / Telegram
                  </label>
                  <input
                    type="text"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+7 (777) 000-00-00"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "10px",
                      fontWeight: 400,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: isDark ? "#4a9eff" : "#1a4fd8",
                      display: "block",
                      marginBottom: "8px",
                    }}
                  >
                    Сообщение
                  </label>
                  <textarea
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Ваш вопрос или пожелание..."
                    rows={4}
                    style={{ ...inputStyle, resize: "none" }}
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 w-full transition-all duration-300"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    padding: "15px 32px",
                    background: "linear-gradient(135deg, #1a4fd8, #2563eb)",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                    boxShadow: isDark ? "0 4px 20px rgba(26,79,216,0.35)" : "0 4px 16px rgba(26,79,216,0.25)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                  }}
                >
                  <Send size={14} />
                  Отправить
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
