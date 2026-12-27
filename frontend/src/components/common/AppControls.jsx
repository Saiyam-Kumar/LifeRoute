import { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Home, Activity, Phone, Building2 } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

// pages that already have the theme toggle in their navbar
const HAS_NAVBAR = ["/", "/features", "/how-it-works", "/team", "/about", "/contact", "/privacy", "/terms", "/data-use"];

const tab = "flex h-16 flex-col items-center justify-center gap-1 text-[11px]";
const link = ({ isActive }) => `${tab} ${isActive ? "text-route" : "text-white/60"}`;

/**
 * Phone: bottom tab bar. Desktop: floating theme button.
 * The signed-in hospital portal has its own navigation (HospitalLayout).
 */
export default function AppControls() {
  const { pathname } = useLocation();

  // a new page should open at the top, not at the old scroll position
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  if (/^\/hospital\/(dashboard|resources|analytics|profile)/.test(pathname)) return null;

  return (
    <>
      {!HAS_NAVBAR.includes(pathname) && (
        <ThemeToggle className="!fixed bottom-5 right-5 z-50 !hidden bg-card shadow-lg md:!flex" />
      )}

      {pathname !== "/patient/loading" && (
        <>
          {/* spacer so the bar never covers page content */}
          <div className="h-[calc(4rem+env(safe-area-inset-bottom))] bg-app md:hidden" />

          <nav
            aria-label="Main"
            className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-5 border-t border-white/10 bg-app/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
          >
            <NavLink to="/" end className={link}>
              <Home size={20} />
              Home
            </NavLink>

            <NavLink to="/patient/assessment" className={link}>
              <Activity size={20} />
              Assess
            </NavLink>

            <a href="tel:112" className={`${tab} font-semibold text-route`}>
              <Phone size={20} />
              Call 112
            </a>

            <NavLink to="/hospital/login" className={link}>
              <Building2 size={20} />
              Hospital
            </NavLink>

            <ThemeToggle stacked />
          </nav>
        </>
      )}
    </>
  );
}
