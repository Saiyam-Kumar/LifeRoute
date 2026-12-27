import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";
import LogoutButton from "./LogoutButton";

const LINKS = [
  { label: "Features", to: "/features" },
  { label: "About", to: "/about" },
  { label: "Team", to: "/team" },
];

function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5 shrink-0"
      aria-label="Go to LifeRoute home"
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="4" cy="21" r="2.5" fill="currentColor" className="text-white" />

        <circle cx="22" cy="5" r="2.5" fill="#FF5A36" />

        <path
          d="M5.5 19.5C11 12 13 12 20 6.5"
          stroke="currentColor" className="text-white"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="1 4.2"
        />
      </svg>

      <span className="font-display font-semibold text-[17px] tracking-tightest text-white">
        LifeRoute
      </span>
    </Link>
  );
}

export default function Navbar() {
  const navigate = useNavigate();

  const goToAssessment = () => {
    navigate("/patient/assessment");
  };

  const goToHospitalLogin = () => {
    navigate("/hospital/login");
  };

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed top-0 inset-x-0 z-[999] bg-app border-b border-white/10 shadow-lg"
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-8 h-[72px]">
        <Logo />

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-[14px] font-medium text-white/70 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}

          {/* Hospital Portal */}
          <button
            onClick={goToHospitalLogin}
            className="text-[14px] font-medium text-white/70 hover:text-white transition-colors"
          >
            Hospital Portal
          </button>
        </div>

        {/* Emergency Assessment */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />

          <LogoutButton compact className="h-11 min-w-11 rounded-xl border border-white/10" />

          <Button
            variant="primary"
            icon={false}
            onClick={goToAssessment}
            className="!px-5 !py-2.5 !text-[13.5px]"
          >
            Emergency Assessment
          </Button>
        </div>

      </nav>
    </motion.header>
  );
}