import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "./theme-provider";
import ReviewCard from "./ReviewCard";

const reviews = [
  {
    name: "Алина К.",
    city: "Алматы",
    product: "Стайлер 5 в 1",
    rating: 5,
    text: "Взяла стайлер месяц назад — это просто космос! Волосы не сохнут, укладка держится весь день. Пять насадок — очень удобно. Упаковка и дизайн — уровень люкс.",
    date: "12 марта 2026",
    avatar: "АК",
  },
  {
    name: "Михаил Т.",
    city: "Астана",
    product: "Беспроводной пылесос",
    rating: 5,
    text: "Пылесос просто огонь! Моет и пылесосит одновременно, ковры чистит идеально. За эту цену — лучшее что я видел на рынке. Доставили быстро, упаковано безупречно.",
    date: "28 февраля 2026",
    avatar: "МТ",
  },
  {
    name: "Гульнара Ж.",
    city: "Шымкент",
    product: "Бустер для лица 4 в 1",
    rating: 5,
    text: "Бустер просто потрясающий! Кожа стала заметно лучше уже через неделю. LED-терапия работает, EMS-лифтинг чувствуется. Цена оправдана на 100%!",
    date: "15 февраля 2026",
    avatar: "ГЖ",
  },
  {
    name: "Дмитрий С.",
    city: "Алматы",
    product: "Массажное кресло",
    rating: 5,
    text: "Кресло изменило мои вечера. После работы 20 минут — и спина как новая. 40 роликов действительно охватывают всё тело. Dynex знает толк в качестве.",
    date: "5 января 2026",
    avatar: "ДС",
  },
  {
    name: "Айгерим Б.",
    city: "Павлодар",
    product: "Отпариватель LEBOT",
    rating: 5,
    text: "Отпариватель — находка! 6 режимов для разных тканей, самоочистка реально удобная. Вешаю прямо в шкаф. Одежда выглядит как из химчистки каждый день.",
    date: "20 декабря 2025",
    avatar: "АБ",
  },
  {
    name: "Нуржан А.",
    city: "Астана",
    product: "Пароочиститель DYNEX STEAM",
    rating: 5,
    text: "Пароочиститель просто чудо — убрала плесень в ванной без единого грамма химии. Дети и кот в безопасности. Скидка 80% сделала покупку вдвойне приятной!",
    date: "8 декабря 2025",
    avatar: "НА",
  },
  {
    name: "Камила Р.",
    city: "Алматы",
    product: "Бустер для лица 4 в 1",
    rating: 5,
    text: "Уже через 2 недели заметила результат — поры уменьшились, овал лица подтянулся. Пользуюсь каждый вечер. Это лучшая инвестиция в уход за собой.",
    date: "3 ноября 2025",
    avatar: "КР",
  },
  {
    name: "Серик О.",
    city: "Алматы",
    product: "Беспроводной пылесос",
    rating: 5,
    text: "Взял для большой квартиры — справляется на ура. Батареи хватает на всю уборку, насадки удобные. Теперь советую всем знакомым.",
    date: "18 октября 2025",
    avatar: "СО",
  },
];

export default function ReviewsSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section
      className="py-24 px-6 relative overflow-hidden"
      style={{
        background: isDark
          ? "radial-gradient(ellipse 100% 80% at 50% 50%, rgba(26,79,216,0.06) 0%, transparent 70%)"
          : "radial-gradient(ellipse 100% 80% at 50% 50%, rgba(26,79,216,0.03) 0%, transparent 70%)",
      }}
    >
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
          opacity: 0.4,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          {/* Left — title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p style={{
              fontFamily: "'Jost', sans-serif", fontSize: "11px", fontWeight: 400,
              letterSpacing: "0.35em", textTransform: "uppercase",
              color: isDark ? "#4a9eff" : "#1a4fd8", marginBottom: "12px",
            }}>
              Отзывы покупателей
            </p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(36px, 5vw, 62px)", fontWeight: 300,
              color: isDark ? "#e8edf8" : "#0a0e1a", lineHeight: 1.1,
            }}>
              Они уже выбрали{" "}
              <span className="gradient-text" style={{ fontStyle: "italic" }}>Dynex</span>
            </h2>
          </motion.div>

          {/* Right — stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex gap-8"
          >
            {[
              { value: "20K+", label: "Клиентов" },
              { value: "4.9", label: "Рейтинг" },
              { value: "98%", label: "Довольны" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={headerInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.25 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <div className="gradient-text" style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(28px, 3vw, 38px)", fontWeight: 600, lineHeight: 1,
                  marginBottom: "4px",
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontFamily: "'Jost', sans-serif", fontSize: "10px", fontWeight: 300,
                  letterSpacing: "0.15em", textTransform: "uppercase",
                  color: isDark ? "#8fa3c7" : "#4a6080",
                }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Reviews grid */}
        <div
          className="reviews-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "14px",
          }}
        >
          {reviews.slice(0, 8).map((review, index) => (
            <ReviewCard key={review.name} review={review} index={index} />
          ))}
        </div>


      </div>
    </section>
  );
}
