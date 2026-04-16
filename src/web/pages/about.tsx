import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useTheme } from "../components/theme-provider";
import { Shield, Award, Users, Cpu, Heart, Globe } from "lucide-react";

const milestones = [
  { year: "2024", event: "Основание Dynex. Первая партия пылесосов продана за 2 недели." },
  { year: "2024", event: "Запуск линейки стайлеров и кухонных комбайнов. 1000 довольных клиентов." },
  { year: "2025", event: "Выход в 5 городов Казахстана. Открытие сервисных центров." },
  { year: "2025", event: "20 000 клиентов. Запуск Smart-линейки с Wi-Fi управлением." },
  { year: "2026", event: "Расширение ассортимента. Сертификат качества международного уровня." },
];

const values = [
  { icon: Shield, title: "Надёжность", text: "Каждое устройство проходит строгий контроль качества из 47 этапов." },
  { icon: Award, title: "Премиальность", text: "Материалы и технологии уровня мировых лидеров индустрии." },
  { icon: Users, title: "Клиент — главное", text: "Мы не просто продаём технику — мы строим долгосрочные отношения." },
  { icon: Cpu, title: "Инновации", text: "Постоянно внедряем умные технологии в повседневные приборы." },
  { icon: Heart, title: "Забота", text: "Сервис 5 лет, живая поддержка, замена при любой неисправности." },
  { icon: Globe, title: "Доступность", text: "Прямые поставки без накруток — лучшие цены для каждого." },
];

// Фотоальбом — только 3 товара
const albumPhotos = [
  {
    src: "/styler3.png",
    label: "Стайлер 5 в 1",
    top: "0%", left: "8%", w: "54%",
    rotate: "-4deg", z: 2,
  },
  {
    src: "/vacuum1.png",
    label: "Пылесос DYNEX",
    top: "8%", left: "44%", w: "50%",
    rotate: "3.5deg", z: 3,
  },
  {
    src: "/steamer2_5.png",
    label: "Отпариватель Compact",
    top: "46%", left: "20%", w: "52%",
    rotate: "-2deg", z: 4,
  },
];

function CollageSection({ isDark }: { isDark: boolean }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ padding: "96px 24px 120px", overflow: "hidden" }}>
      <div style={{
        maxWidth: "1180px", margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "60px", alignItems: "center",
      }}>

        {/* Левая часть — текст */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 400,
              letterSpacing: "0.35em", textTransform: "uppercase",
              color: isDark ? "#4a9eff" : "#1a4fd8", marginBottom: "16px",
            }}
          >Наша миссия</motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.07, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(34px, 4vw, 54px)", fontWeight: 300,
              color: isDark ? "#e8edf8" : "#0a0e1a",
              lineHeight: 1.15, marginBottom: "24px",
            }}
          >
            Комфорт —<br />это не роскошь.<br />
            <span className="gradient-text" style={{ fontStyle: "italic" }}>Это стандарт.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Jost', sans-serif", fontSize: "14px", fontWeight: 300,
              lineHeight: 1.85, color: isDark ? "#8fa3c7" : "#4a6080",
              marginBottom: "16px",
            }}
          >
            Мы верим, что каждая семья заслуживает техники, которая работает идеально,
            выглядит безупречно и служит годами. Поэтому Dynex не идёт на компромисс
            в вопросах качества.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'Jost', sans-serif", fontSize: "14px", fontWeight: 300,
              lineHeight: 1.85, color: isDark ? "#8fa3c7" : "#4a6080",
              marginBottom: "40px",
            }}
          >
            Прямые контракты с производителями, собственная лаборатория контроля качества
            и команда инженеров с опытом в ведущих мировых брендах.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "14px" }}
          >
            {[
              { value: "20 000+", label: "Клиентов" },
              { value: "47", label: "Этапов контроля" },
              { value: "1,5 года", label: "На рынке" },
              { value: "5 лет", label: "Гарантийный сервис" },
            ].map((stat) => (
              <div key={stat.label} style={{
                background: isDark
                  ? "linear-gradient(145deg, rgba(17,24,39,0.7), rgba(13,27,75,0.4))"
                  : "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(232,237,248,0.6))",
                border: isDark ? "1px solid rgba(74,158,255,0.1)" : "1px solid rgba(26,79,216,0.1)",
                borderRadius: "14px", padding: "20px 22px",
              }}>
                <div className="gradient-text" style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 600, lineHeight: 1, marginBottom: "6px",
                }}>{stat.value}</div>
                <div style={{
                  fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 300,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  color: isDark ? "#8fa3c7" : "#4a6080",
                }}>{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Правая часть — фотоальбом */}
        <div style={{ position: "relative", height: "580px" }}>

          {/* Мягкий блоб-фон */}
          <div style={{
            position: "absolute", top: "15%", left: "5%",
            width: "90%", height: "70%", borderRadius: "50%",
            background: isDark
              ? "radial-gradient(circle, rgba(26,79,216,0.1) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(26,79,216,0.06) 0%, transparent 70%)",
            filter: "blur(50px)", pointerEvents: "none",
          }} />

          {albumPhotos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.85, rotate: 0, y: 30 }}
              animate={inView ? {
                opacity: 1, scale: 1,
                rotate: parseFloat(photo.rotate),
                y: 0,
              } : {}}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{
                scale: 1.02, rotate: 0, zIndex: 20,
                transition: { duration: 0.15, ease: [0.16, 1, 0.3, 1] },
              }}
              style={{
                position: "absolute",
                top: photo.top, left: photo.left,
                width: photo.w,
                zIndex: photo.z,
                cursor: "default",
                // Полароид-рамка
                background: isDark ? "#1a1f2e" : "#fff",
                padding: "10px 10px 32px 10px",
                borderRadius: "4px",
                boxShadow: isDark
                  ? "0 12px 48px rgba(0,0,0,0.7), 0 2px 8px rgba(0,0,0,0.5)"
                  : "0 12px 48px rgba(0,0,0,0.15), 0 2px 6px rgba(0,0,0,0.08)",
              }}
            >
              {/* Фото */}
              <div style={{ overflow: "hidden", borderRadius: "2px" }}>
                <img
                  src={photo.src}
                  alt={photo.label}
                  style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", display: "block" }}
                />
              </div>
              {/* Подпись полароида */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                height: "32px",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "11px", fontWeight: 400, fontStyle: "italic",
                  letterSpacing: "0.06em",
                  color: isDark ? "rgba(160,180,220,0.5)" : "rgba(80,100,140,0.45)",
                }}>{photo.label}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default function AboutPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section
        className="pt-32 pb-20 px-6"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(26,79,216,0.15) 0%, transparent 70%), #0a0e1a"
            : "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(26,79,216,0.08) 0%, transparent 70%), #f4f6fb",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: isDark ? "#4a9eff" : "#1a4fd8",
              marginBottom: "16px",
            }}
          >
            О бренде
          </p>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(44px, 7vw, 80px)",
              fontWeight: 300,
              color: isDark ? "#e8edf8" : "#0a0e1a",
              lineHeight: 1.05,
              marginBottom: "24px",
            }}
          >
            Мы создаём{" "}
            <span className="gradient-text" style={{ fontStyle: "italic" }}>
              будущее
            </span>{" "}
            вашего дома
          </h1>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "15px",
              fontWeight: 300,
              lineHeight: 1.8,
              color: isDark ? "#8fa3c7" : "#4a6080",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Dynex — казахстанский бренд премиальной бытовой техники, основанный с одной целью:
            сделать технологии мирового уровня доступными для каждого дома.
          </p>
        </div>
      </section>

      {/* Mission + Collage */}
      <CollageSection isDark={isDark} />



      {/* Values */}
      <section
        className="py-20 px-6"
        style={{
          background: isDark
            ? "rgba(13,27,75,0.1)"
            : "rgba(26,79,216,0.02)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(32px, 4.5vw, 56px)",
                fontWeight: 300,
                color: isDark ? "#e8edf8" : "#0a0e1a",
                lineHeight: 1.1,
              }}
            >
              Наши{" "}
              <span className="gradient-text" style={{ fontStyle: "italic" }}>
                ценности
              </span>
            </h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
          }} className="values-grid">
            {values.map(({ icon: Icon, title, text }, i) => {
              // Уникальный насыщенный градиент для каждой карточки (тёмный)
              const bgsDark = [
                "linear-gradient(145deg, #0d1b4b 0%, #081228 100%)",
                "linear-gradient(145deg, #111a4a 0%, #070e2a 100%)",
                "linear-gradient(145deg, #0a1940 0%, #060d24 100%)",
                "linear-gradient(145deg, #0e1c50 0%, #090f2c 100%)",
                "linear-gradient(145deg, #0b1845 0%, #070b25 100%)",
                "linear-gradient(145deg, #0f1d52 0%, #080d2e 100%)",
              ];
              const accentsDark = [
                "rgba(74,130,255,0.18)", "rgba(100,90,255,0.16)",
                "rgba(60,160,255,0.14)", "rgba(80,200,230,0.14)",
                "rgba(120,100,255,0.16)", "rgba(50,140,255,0.15)",
              ];
              const bgsLight = [
                "linear-gradient(145deg, #1a3fa8 0%, #0f2872 100%)",
                "linear-gradient(145deg, #2235a8 0%, #121d78 100%)",
                "linear-gradient(145deg, #1545b8 0%, #0d2a80 100%)",
                "linear-gradient(145deg, #1050b0 0%, #093278 100%)",
                "linear-gradient(145deg, #1e38b0 0%, #102070 100%)",
                "linear-gradient(145deg, #1248b8 0%, #0b2a7c 100%)",
              ];
              return (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    position: "relative",
                    borderRadius: "18px",
                    overflow: "hidden",
                    aspectRatio: "4/3",
                    cursor: "default",
                    boxShadow: isDark
                      ? "0 4px 24px rgba(0,0,0,0.5)"
                      : "0 4px 24px rgba(10,30,100,0.25)",
                    background: isDark ? bgsDark[i] : bgsLight[i],
                  }}
                >
                  {/* Световое пятно */}
                  <div style={{
                    position: "absolute", inset: 0, pointerEvents: "none",
                    background: `radial-gradient(ellipse at 75% 25%, ${isDark ? accentsDark[i] : "rgba(255,255,255,0.12)"} 0%, transparent 65%)`,
                  }} />

                  {/* Центральный overlay */}
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "radial-gradient(ellipse at center, rgba(3,6,18,0.2) 0%, rgba(3,6,18,0.55) 100%)",
                  }} />

                  {/* Контент по центру */}
                  <div style={{
                    position: "absolute", inset: 0,
                    display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center",
                    padding: "24px 28px",
                    textAlign: "center",
                    gap: "0",
                  }}>
                    {/* Иконка */}
                    <div style={{
                      width: "48px", height: "48px",
                      background: "rgba(255,255,255,0.1)",
                      border: "1px solid rgba(255,255,255,0.18)",
                      borderRadius: "14px",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      backdropFilter: "blur(8px)",
                      marginBottom: "14px",
                      flexShrink: 0,
                    }}>
                      <Icon size={20} color="rgba(200,220,255,0.9)" strokeWidth={1.5} />
                    </div>

                    <h3 style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "clamp(18px, 1.8vw, 23px)", fontWeight: 500,
                      color: "#fff",
                      lineHeight: 1.2, letterSpacing: "0.01em",
                      margin: "0 0 10px",
                      textShadow: "0 2px 12px rgba(0,0,0,0.5)",
                    }}>{title}</h3>

                    <p style={{
                      fontFamily: "'Jost', sans-serif", fontSize: "12.5px", fontWeight: 300,
                      lineHeight: 1.65, color: "rgba(210,225,255,0.78)",
                      margin: 0,
                      textShadow: "0 1px 6px rgba(0,0,0,0.4)",
                    }}>{text}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(32px, 4.5vw, 56px)",
                fontWeight: 300,
                color: isDark ? "#e8edf8" : "#0a0e1a",
              }}
            >
              История{" "}
              <span className="gradient-text" style={{ fontStyle: "italic" }}>
                Dynex
              </span>
            </h2>
          </div>
          <div className="relative">
            <div
              className="absolute left-16 top-0 bottom-0 w-px"
              style={{
                background: isDark
                  ? "linear-gradient(to bottom, transparent, rgba(74,158,255,0.3), transparent)"
                  : "linear-gradient(to bottom, transparent, rgba(26,79,216,0.2), transparent)",
              }}
            />
            <div className="flex flex-col gap-8">
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-8 items-start">
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "22px",
                      fontWeight: 600,
                      color: isDark ? "#4a9eff" : "#1a4fd8",
                      width: "64px",
                      flexShrink: 0,
                      textAlign: "right",
                      paddingTop: "2px",
                    }}
                  >
                    {m.year}
                  </div>
                  <div
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #1a4fd8, #4a9eff)",
                      flexShrink: 0,
                      marginTop: "8px",
                    }}
                  />
                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "14px",
                      fontWeight: 300,
                      lineHeight: 1.7,
                      color: isDark ? "#8fa3c7" : "#4a6080",
                      paddingTop: "2px",
                    }}
                  >
                    {m.event}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
