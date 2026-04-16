import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./theme-provider";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 16 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            position: "fixed", bottom: "32px", left: "32px", zIndex: 999,
            width: "48px", height: "48px", borderRadius: "50%",
            border: "none",
            background: hovered
              ? "linear-gradient(135deg, #3b6ef0 0%, #1a4fd8 100%)"
              : isDark
                ? "linear-gradient(135deg, rgba(58,106,240,0.85) 0%, rgba(26,79,216,0.75) 100%)"
                : "linear-gradient(135deg, #4a7ef5 0%, #1a4fd8 100%)",
            color: "#fff",
            cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: hovered
              ? "0 8px 32px rgba(26,79,216,0.55), 0 2px 8px rgba(26,79,216,0.3)"
              : isDark
                ? "0 4px 20px rgba(26,79,216,0.4), 0 1px 6px rgba(0,0,0,0.3)"
                : "0 4px 20px rgba(26,79,216,0.3), 0 1px 6px rgba(26,79,216,0.15)",
            transition: "background 0.25s ease, box-shadow 0.25s ease",
          }}
        >
          <motion.div
            animate={{ y: hovered ? -2 : 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <ArrowUp size={18} strokeWidth={2.5} />
          </motion.div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
