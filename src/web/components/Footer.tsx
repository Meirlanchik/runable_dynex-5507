import { useTheme } from "./theme-provider";
import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer
      className="py-16 px-6"
      style={{
        background: isDark
          ? "linear-gradient(to top, rgba(13,27,75,0.4) 0%, transparent 100%), rgba(10,14,26,0.9)"
          : "linear-gradient(to top, rgba(26,79,216,0.05) 0%, transparent 100%), rgba(244,246,251,0.9)",
        borderTop: isDark
          ? "1px solid rgba(74,158,255,0.1)"
          : "1px solid rgba(26,79,216,0.1)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img
              src={isDark ? "/dynex-logo-dark.png" : "/dynex-logo-light.png"}
              alt="Dynex"
              className="mb-4"
              style={{
                height: "44px", width: "auto", display: "block",
                filter: isDark
                  ? "drop-shadow(0 0 14px rgba(26,79,216,0.4)) drop-shadow(0 2px 6px rgba(0,0,0,0.5))"
                  : "drop-shadow(0 1px 4px rgba(26,79,216,0.15)) drop-shadow(0 2px 6px rgba(0,0,0,0.08))",
              }}
            />
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "13px",
                fontWeight: 300,
                lineHeight: 1.7,
                color: isDark ? "#8fa3c7" : "#4a6080",
                maxWidth: "320px",
                marginBottom: "20px",
              }}
            >
              Премиум бытовая техника нового поколения. Создаём комфорт и технологии для вашего дома с 2024 года.
            </p>
            {/* Social */}
            <div className="flex flex-wrap gap-3">
              {[
                {
                  label: "Instagram",
                  href: "https://www.instagram.com/dynex.kz/",
                  svg: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <circle cx="12" cy="12" r="4"/>
                      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                    </svg>
                  ),
                },
                {
                  label: "Telegram",
                  href: "#",
                  svg: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21.5 2L2 9.5l7 2.5 2.5 7L21.5 2z"/>
                      <path d="M9 12l3 3"/>
                    </svg>
                  ),
                },
                {
                  label: "WhatsApp",
                  href: "https://wa.me/77068575000",
                  svg: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                    </svg>
                  ),
                },
                {
                  label: "YouTube",
                  href: "#",
                  svg: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
                    </svg>
                  ),
                },
                {
                  label: "TikTok",
                  href: "#",
                  svg: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
                    </svg>
                  ),
                },
                {
                  label: "VK",
                  href: "#",
                  svg: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M13.162 18.994c.609 0 .858-.406.851-.979-.031-1.668.756-2.554 1.32-2.554.49 0 .698.343.698 1.373v2.16h1.943v-2.433c0-1.693-.537-2.64-1.882-2.64-.966 0-1.61.509-1.943 1.146h-.031l-.105-1.011h-1.698c.031.582.063 1.219.063 1.955v4.25h1.784v-.267zm-5.016.267h1.784v-7.33H8.146v7.33zm.894-8.47c.609 0 .978-.4.978-.893-.011-.505-.369-.893-.966-.893s-.978.388-.978.893c0 .493.357.893.956.893h.01zm-4.457 8.47h1.784v-3.921c0-.15.011-.3.056-.407.122-.3.4-.611.868-.611.611 0 .856.467.856 1.148v3.791h1.784v-4.037c0-1.648-.879-2.416-2.051-2.416-.962 0-1.384.534-1.617.899h.023l-.09-.774H4.667c.034.522.056 1.144.056 1.878v4.45h-.14z"/>
                    </svg>
                  ),
                },
              ].map(({ label, href, svg }) => (
                <a
                  key={label}
                  href={href}
                  className="transition-all duration-200"
                  style={{
                    width: "36px",
                    height: "36px",
                    background: isDark ? "rgba(74,158,255,0.1)" : "rgba(26,79,216,0.08)",
                    border: isDark ? "1px solid rgba(74,158,255,0.18)" : "1px solid rgba(26,79,216,0.15)",
                    borderRadius: "9px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: isDark ? "#4a9eff" : "#1a4fd8",
                    textDecoration: "none",
                    flexShrink: 0,
                  }}
                  title={label}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = isDark ? "rgba(74,158,255,0.2)" : "rgba(26,79,216,0.15)";
                    el.style.borderColor = isDark ? "rgba(74,158,255,0.4)" : "rgba(26,79,216,0.35)";
                    el.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = isDark ? "rgba(74,158,255,0.1)" : "rgba(26,79,216,0.08)";
                    el.style.borderColor = isDark ? "rgba(74,158,255,0.18)" : "rgba(26,79,216,0.15)";
                    el.style.transform = "translateY(0)";
                  }}
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "18px",
                fontWeight: 500,
                letterSpacing: "0.08em",
                color: isDark ? "#e8edf8" : "#0a0e1a",
                marginBottom: "16px",
              }}
            >
              Навигация
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Главная", href: "/" },
                { label: "Каталог", href: "/products" },
                { label: "О нас", href: "/about" },
                { label: "Контакты", href: "/contact" },
              ].map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className="cursor-pointer transition-colors duration-150"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "13px",
                      fontWeight: 300,
                      letterSpacing: "0.05em",
                      color: isDark ? "#8fa3c7" : "#4a6080",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLSpanElement).style.color = isDark ? "#4a9eff" : "#1a4fd8";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLSpanElement).style.color = isDark ? "#8fa3c7" : "#4a6080";
                    }}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Contacts */}
          <div>
            <h4
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "18px",
                fontWeight: 500,
                letterSpacing: "0.08em",
                color: isDark ? "#e8edf8" : "#0a0e1a",
                marginBottom: "16px",
              }}
            >
              Контакты
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { icon: Phone, text: "+7 706 857 5000" },
                { icon: Mail, text: "instagram: @dynex.kz" },
                { icon: MapPin, text: "Астана, шоссе Коргалжын, 6/122" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <Icon
                    size={13}
                    color={isDark ? "#4a9eff" : "#1a4fd8"}
                    strokeWidth={1.5}
                    style={{ flexShrink: 0 }}
                  />
                  <span
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "13px",
                      fontWeight: 300,
                      color: isDark ? "#8fa3c7" : "#4a6080",
                    }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4"
          style={{
            borderTop: isDark
              ? "1px solid rgba(74,158,255,0.08)"
              : "1px solid rgba(26,79,216,0.08)",
            paddingTop: "24px",
          }}
        >
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "11px",
              fontWeight: 300,
              letterSpacing: "0.08em",
              color: isDark ? "rgba(143,163,199,0.5)" : "rgba(74,96,128,0.5)",
            }}
          >
            © 2024–2026 ИП DYNEX · БИН 050504500011
          </p>
          <div className="flex gap-6">
            {["Политика конфиденциальности", "Условия использования"].map((text) => (
              <a
                key={text}
                href="#"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "11px",
                  fontWeight: 300,
                  letterSpacing: "0.08em",
                  color: isDark ? "rgba(143,163,199,0.4)" : "rgba(74,96,128,0.4)",
                  textDecoration: "none",
                }}
              >
                {text}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
