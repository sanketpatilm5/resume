import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { dockItems } from "../data/content";
import type { Theme } from "../hooks/useTheme";

const MOBILE_MQ = "(max-width: 720px)";

const icons: Record<(typeof dockItems)[number]["icon"], ReactNode> = {
  home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" />
    </svg>
  ),
  briefcase: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  works: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 17 10 4l3 6 3-3 4 10H4Z" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M8 4 4 12l4 8M16 4l4 8-4 8M14 4l-4 16" />
    </svg>
  ),
  award: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="9" r="5" />
      <path d="M9.5 13.5 8 21l4-2 4 2-1.5-7.5" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
};

type DockProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

type Placement = "bottom" | "side";

const STAGGER = 0.055;
const ITEM_COUNT = dockItems.length + 1;

export function Dock({ theme, onToggleTheme }: DockProps) {
  const location = useLocation();
  const onContact = location.pathname === "/contact";
  const reduce = useReducedMotion();
  const [activeSection, setActiveSection] = useState("top");
  const [placement, setPlacement] = useState<Placement>("bottom");
  const [showBottom, setShowBottom] = useState(true);
  const [showSide, setShowSide] = useState(false);
  const [trail, setTrail] = useState(false);
  const [toSide, setToSide] = useState(true);
  const busy = useRef(false);
  const placementRef = useRef<Placement>("bottom");
  const timers = useRef<number[]>([]);
  const bottomAnchorRef = useRef<HTMLDivElement>(null);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  const transferTo = (next: Placement) => {
    if (busy.current || placementRef.current === next) return;
    busy.current = true;
    placementRef.current = next;
    const goingSide = next === "side";
    setToSide(goingSide);
    setPlacement(next);

    if (reduce) {
      setShowBottom(!goingSide);
      setShowSide(goingSide);
      setTrail(false);
      busy.current = false;
      return;
    }

    clearTimers();
    setTrail(true);

    if (goingSide) {
      // Keep bottom visible while side + trail overlap, then drop bottom
      setShowSide(true);
      timers.current.push(
        window.setTimeout(() => setShowBottom(false), 280),
        window.setTimeout(() => setTrail(false), 720),
        window.setTimeout(() => {
          busy.current = false;
        }, 780),
      );
    } else {
      setShowBottom(true);
      timers.current.push(
        window.setTimeout(() => setShowSide(false), 280),
        window.setTimeout(() => setTrail(false), 720),
        window.setTimeout(() => {
          busy.current = false;
        }, 780),
      );
    }
  };

  // Keep bottom dock glued to the *visual* viewport (stops mobile chrome jump)
  useEffect(() => {
    const GAP_PX = 28; // ~1.75rem — matches “good” position

    const pinBottomDock = () => {
      const el = bottomAnchorRef.current;
      if (!el) return;
      const vv = window.visualViewport;
      if (!vv) {
        el.style.bottom = `${GAP_PX}px`;
        el.style.transform = "none";
        return;
      }
      const inset = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      el.style.bottom = `${GAP_PX + inset}px`;
      el.style.transform = "none";
    };

    pinBottomDock();
    const vv = window.visualViewport;
    vv?.addEventListener("resize", pinBottomDock);
    vv?.addEventListener("scroll", pinBottomDock);
    window.addEventListener("resize", pinBottomDock);
    window.addEventListener("scroll", pinBottomDock, { passive: true });

    return () => {
      vv?.removeEventListener("resize", pinBottomDock);
      vv?.removeEventListener("scroll", pinBottomDock);
      window.removeEventListener("resize", pinBottomDock);
      window.removeEventListener("scroll", pinBottomDock);
    };
  }, [showBottom]);

  useEffect(() => {
    const updateActive = () => {
      if (onContact) return;
      const marker = window.scrollY + window.innerHeight * 0.35;
      const sections = dockItems
        .filter((item) => item.section)
        .map((item) => document.getElementById(item.section!))
        .filter((el): el is HTMLElement => Boolean(el));

      let current = "top";
      for (const section of sections) {
        if (section.offsetTop <= marker) current = section.id;
      }
      setActiveSection(current);
    };

    const readHeroVisible = () => {
      const hero = document.getElementById("top");
      if (!hero) return true;
      const rect = hero.getBoundingClientRect();
      // Still "on hero" while a solid chunk of it remains in view
      return rect.bottom > window.innerHeight * 0.42;
    };

    const isMobile = () => window.matchMedia(MOBILE_MQ).matches;

    const syncPlacement = () => {
      updateActive();

      // Mobile: always keep centered bottom pill — no side transfer / no hide shift
      if (isMobile()) {
        if (placementRef.current !== "bottom") {
          busy.current = false;
          clearTimers();
          placementRef.current = "bottom";
          setPlacement("bottom");
          setTrail(false);
        }
        setShowBottom(true);
        setShowSide(false);
        return;
      }

      if (onContact) {
        transferTo("side");
        return;
      }
      transferTo(readHeroVisible() ? "bottom" : "side");
    };

    syncPlacement();
    window.addEventListener("scroll", syncPlacement, { passive: true });
    window.addEventListener("resize", syncPlacement);

    const hero = document.getElementById("top");
    let io: IntersectionObserver | undefined;
    if (hero) {
      io = new IntersectionObserver(() => syncPlacement(), {
        threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 1],
      });
      io.observe(hero);
    }

    return () => {
      window.removeEventListener("scroll", syncPlacement);
      window.removeEventListener("resize", syncPlacement);
      io?.disconnect();
      clearTimers();
      busy.current = false;
    };
  }, [onContact, location.pathname, reduce]);

  const renderStaticItems = () => (
    <>
      {dockItems.map((item) => {
        const isActive = item.section
          ? !onContact && activeSection === item.section
          : onContact;

        return (
          <div key={item.to} className="dock-droplet">
            <Link
              to={item.to}
              title={item.label}
              aria-label={item.label}
              className={isActive ? "is-active" : undefined}
            >
              {icons[item.icon]}
            </Link>
          </div>
        );
      })}
      <div className="dock-droplet">
        <button
          type="button"
          className="dock-theme"
          onClick={onToggleTheme}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          <ThemeIcon theme={theme} />
        </button>
      </div>
    </>
  );

  const renderItems = (arriving: boolean) => (
    <>
      {dockItems.map((item, index) => {
        const isActive = item.section
          ? !onContact && activeSection === item.section
          : onContact;

        return (
          <motion.div
            key={item.to}
            className="dock-droplet"
            initial={
              reduce
                ? false
                : arriving
                  ? {
                      opacity: 0,
                      scale: 0.35,
                      y: toSide ? 18 : -18,
                    }
                  : false
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    type: "spring",
                    stiffness: 460,
                    damping: 28,
                    delay: arriving ? 0.12 + index * STAGGER : 0,
                  }
            }
          >
            <Link
              to={item.to}
              title={item.label}
              aria-label={item.label}
              className={isActive ? "is-active" : undefined}
            >
              {icons[item.icon]}
            </Link>
          </motion.div>
        );
      })}
      <motion.div
        className="dock-droplet"
        initial={
          reduce
            ? false
            : arriving
              ? { opacity: 0, scale: 0.35, y: toSide ? 18 : -18 }
              : false
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={
          reduce
            ? { duration: 0 }
            : {
                type: "spring",
                stiffness: 460,
                damping: 28,
                delay: arriving ? 0.12 + dockItems.length * STAGGER : 0,
              }
        }
      >
        <button
          type="button"
          className="dock-theme"
          onClick={onToggleTheme}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          <ThemeIcon theme={theme} />
        </button>
      </motion.div>
    </>
  );

  return (
    <div
      className={`dock-root${placement === "side" ? " is-side" : ""}`}
      aria-label="Primary"
    >
      {showBottom ? (
        <div ref={bottomAnchorRef} className="dock-anchor dock-anchor-bottom">
          <nav className="dock dock-bottom">{renderStaticItems()}</nav>
        </div>
      ) : null}

      <AnimatePresence>
        {showSide && (
          <motion.div
            key="dock-side"
            className="dock-anchor dock-anchor-side"
            initial={{ opacity: 0, scale: 0.88, x: -12 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{
              opacity: 0,
              scale: 0.82,
              x: -16,
              transition: { duration: 0.28, ease: [0.65, 0.05, 0.36, 1] },
            }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="dock dock-side">
              {renderItems(placement === "side" && trail)}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {trail && !reduce && (
          <motion.div
            key="dock-trail"
            className="dock-trail"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            {Array.from({ length: ITEM_COUNT }).map((_, index) => (
              <motion.span
                key={index}
                className="dock-trail-drop"
                initial={{
                  left: toSide ? "50%" : "1.55rem",
                  top: toSide ? "calc(100% - 2.15rem)" : `${30 + index * 6}%`,
                  opacity: 1,
                  scale: 1,
                }}
                animate={{
                  left: toSide ? "1.55rem" : "50%",
                  top: toSide
                    ? `${30 + index * 6}%`
                    : "calc(100% - 2.15rem)",
                  opacity: [1, 1, 0.85, 0],
                  scale: [1, 0.75, 0.45, 0.2],
                }}
                transition={{
                  duration: 0.62,
                  delay: index * STAGGER,
                  ease: [0.4, 0, 0.2, 1],
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === "dark" ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5Z" />
    </svg>
  );
}
