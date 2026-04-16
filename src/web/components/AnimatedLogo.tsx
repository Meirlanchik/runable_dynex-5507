import { useTheme } from "./theme-provider";
import { Link } from "wouter";

export default function AnimatedLogo() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <>
      <style>{`
        @keyframes emblem-glow {
          0%, 100% { filter: drop-shadow(0 0 3px rgba(58,100,240,0.18)) drop-shadow(0 0 7px rgba(58,100,240,0.08)); }
          50%       { filter: drop-shadow(0 0 6px rgba(90,150,255,0.32)) drop-shadow(0 0 14px rgba(58,100,240,0.15)); }
        }
        @keyframes emblem-glow-light {
          0%, 100% { filter: drop-shadow(0 1px 2px rgba(26,79,216,0.1)); }
          50%       { filter: drop-shadow(0 1px 5px rgba(26,79,216,0.22)); }
        }
        .dynex-emblem {
          animation: ${isDark ? "emblem-glow" : "emblem-glow-light"} 3.5s ease-in-out infinite;
          transition: transform 0.3s ease;
          display: block;
        }
        .dynex-logo-root {
          cursor: pointer; user-select: none; display: inline-block; line-height: 0;
        }
        .dynex-logo-root:hover .dynex-emblem {
          animation: none;
          filter: ${isDark
            ? "drop-shadow(0 0 8px rgba(74,126,245,0.55)) drop-shadow(0 0 18px rgba(74,126,245,0.2))"
            : "drop-shadow(0 2px 6px rgba(26,79,216,0.28))"};
          transform: translateY(-1px);
        }
      `}</style>

      <Link href="/">
        <div className="dynex-logo-root">
          <div style={{ display: "flex", alignItems: "flex-start", marginTop: "4px", position: "relative" }}>

            {/* Эмблема */}
            <img
              className="dynex-emblem"
              src="/dynex-emblem.png"
              alt="Dynex"
              style={{ height: "50px", width: "auto", position: "relative", zIndex: 1 }}
            />

            {/* Основной текст + его отражение в одном блоке */}
            <div style={{ position: "relative", marginLeft: "-28px", marginTop: "12px", zIndex: 2 }}>

              {/* Основной текст */}
              <svg
                className="dynex-svg-text"
                viewBox="0 0 280 46"
                height="30"
                style={{ display: "block", overflow: "visible" }}
              >
                <defs>
                  <linearGradient id="dg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="310" y2="0">
                    <stop offset="0%"   stopColor={isDark ? "#3a6ef0" : "#1a4fd8"} />
                    <stop offset="30%"  stopColor={isDark ? "#7ab4ff" : "#3b72f2"} />
                    <stop offset="50%"  stopColor={isDark ? "#ffffff" : "#0a0e1a"} />
                    <stop offset="70%"  stopColor={isDark ? "#7ab4ff" : "#3b72f2"} />
                    <stop offset="100%" stopColor={isDark ? "#3a6ef0" : "#1a4fd8"} />
                    <animateTransform
                      attributeName="gradientTransform"
                      type="translate"
                      from="-310 0"
                      to="310 0"
                      dur="3s"
                      repeatCount="indefinite"
                    />
                  </linearGradient>

                </defs>

                <text x="0" y="44"
                  fontFamily="'Cormorant Garamond', serif"
                  fontSize="42" fontWeight="600" letterSpacing="8"
                  fill="url(#dg)"
                >DYNEX</text>
              </svg>

            </div>
          </div>
        </div>
      </Link>
    </>
  );
}
