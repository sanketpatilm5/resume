import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { EMAIL } from "../data/content";
import { scrollToHash, scrollToTop, useLenis } from "../hooks/useLenis";
import { useTheme } from "../hooks/useTheme";
import { Dock } from "./Dock";
import { SocialIcons } from "./SocialIcons";

export function Layout() {
  const [year, setYear] = useState(2026);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  useLenis();

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() => scrollToHash(location.hash));
      return;
    }
    scrollToTop();
  }, [location.pathname, location.hash]);

  return (
    <>
      <div className="dot-grid" aria-hidden="true" />
      <Outlet />
      <footer className="site-footer">
        <div className="footer-main">
          <p>Thank you for visiting</p>
          <div className="footer-cta">
            <Link to="/contact" className="footer-contact">
              Contact me
            </Link>
            <span className="footer-cta-sep" aria-hidden="true">
              ·
            </span>
            <a href={EMAIL} className="footer-email">
              Email me
            </a>
          </div>
        </div>
        <div className="footer-right">
          <SocialIcons className="social-icons footer-social-icons" />
          <p>© {year} Sanket Patil · Mumbai</p>
        </div>
      </footer>
      <Dock theme={theme} onToggleTheme={toggleTheme} />
    </>
  );
}
