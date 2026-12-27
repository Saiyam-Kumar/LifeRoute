import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  BedDouble,
  BarChart3,
  Building2,
  LogOut,
} from "lucide-react";
import ThemeToggle from "../components/common/ThemeToggle";

const NAV_ITEMS = [
  {
    label: "Dashboard",
    path: "/hospital/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Resources",
    path: "/hospital/resources",
    icon: BedDouble,
  },
  {
    label: "Analytics",
    path: "/hospital/analytics",
    icon: BarChart3,
  },
  {
    label: "Hospital Profile",
    path: "/hospital/profile",
    icon: Building2,
  },
];

function LifeRouteLogo({ mobile = false }) {
  return (
    <svg
      width={mobile ? 28 : 32}
      height={mobile ? 28 : 32}
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="4"
        cy="21"
        r="2.5"
        fill="currentColor" className="text-white"
      />

      <circle
        cx="22"
        cy="5"
        r="2.5"
        fill="#FF5A36"
      />

      <path
        d="M5.5 19.5C11 12 13 12 20 6.5"
        stroke="currentColor" className="text-white"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="1 4.2"
      />
    </svg>
  );
}

export default function HospitalLayout() {
  return (
    <div className="min-h-screen bg-app text-white">

      {/* ========================================================== */}
      {/* MOBILE TOP BAR                                             */}
      {/* ========================================================== */}

      <header className="fixed inset-x-0 top-0 z-40 flex h-[calc(4rem+env(safe-area-inset-top))] items-center justify-between border-b pt-[env(safe-area-inset-top)] border-white/[0.08] bg-app/90 px-5 backdrop-blur-xl lg:hidden">

        <div className="flex items-center gap-3">

          <LifeRouteLogo mobile />

          <div>
            <p className="font-display text-sm font-semibold">
              LifeRoute
            </p>

            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
              Hospital Portal
            </p>
          </div>

        </div>

        <ThemeToggle />

      </header>


      {/* Phone navigation: bottom tabs */}
      <nav
        aria-label="Hospital portal"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-white/10 bg-app/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
      >
        {NAV_ITEMS.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex h-16 flex-col items-center justify-center gap-1 text-[11px] ${isActive ? "text-route" : "text-white/60"}`
            }
          >
            <Icon size={20} />
            {label.replace("Hospital ", "")}
          </NavLink>
        ))}
      </nav>


      {/* ========================================================== */}
      {/* MAIN LAYOUT                                                */}
      {/* ========================================================== */}

      <div className="flex min-h-screen">


        {/* ======================================================== */}
        {/* DESKTOP SIDEBAR                                          */}
        {/* ======================================================== */}

        <aside className="fixed inset-y-0 left-0 z-30 hidden w-[250px] border-r border-white/[0.08] bg-side lg:flex lg:flex-col">


          {/* ====================================================== */}
          {/* LOGO                                                    */}
          {/* ====================================================== */}

          <div className="flex h-[82px] items-center border-b border-white/[0.07] px-6">

            <div className="flex items-center gap-3">

              <LifeRouteLogo />

              <div>

                <p className="font-display text-[16px] font-semibold tracking-tight text-white">
                  LifeRoute
                </p>

                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
                  Hospital Portal
                </p>

              </div>

            </div>

          </div>


          {/* ====================================================== */}
          {/* NAVIGATION                                              */}
          {/* ====================================================== */}

          <div className="flex-1 px-4 py-7">

            <p className="mb-3 px-3 font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-white/25">
              Portal
            </p>


            <nav className="space-y-1.5">

              {NAV_ITEMS.map((item) => {

                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      [
                        "group relative flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm transition-all duration-200",
                        isActive
                          ? "bg-[#FF5A36]/[0.09] text-white"
                          : "text-white/40 hover:bg-white/[0.035] hover:text-white/80",
                      ].join(" ")
                    }
                  >

                    {({ isActive }) => (
                      <>

                        {isActive && (
                          <span className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full bg-[#FF5A36]" />
                        )}


                        <Icon
                          size={17}
                          strokeWidth={
                            isActive ? 2 : 1.7
                          }
                          className={
                            isActive
                              ? "text-[#FF5A36]"
                              : "text-white/35 transition-colors group-hover:text-white/60"
                          }
                        />


                        <span>
                          {item.label}
                        </span>

                      </>
                    )}

                  </NavLink>
                );

              })}

            </nav>

          </div>


          {/* ====================================================== */}
          {/* BOTTOM HOSPITAL STATUS                                  */}
          {/* ====================================================== */}

          <div className="border-t border-white/[0.07] p-4">

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">

              <div className="flex items-center gap-2">

                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.65)]" />

                <span className="text-xs font-medium text-white/70">
                  Portal Active
                </span>

              </div>


              <p className="mt-2 text-[11px] leading-5 text-white/30">
                Hospital information is connected to the LifeRoute routing
                system.
              </p>

            </div>


            <ThemeToggle label className="mt-3 w-full" />


            <button
              type="button"
              className="mt-3 flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm text-white/35 transition hover:bg-white/[0.035] hover:text-white/70"
            >

              <LogOut
                size={17}
                strokeWidth={1.7}
              />

              <span>
                Sign out
              </span>

            </button>

          </div>

        </aside>


        {/* ======================================================== */}
        {/* MAIN CONTENT                                             */}
        {/* ======================================================== */}

        <main className="min-w-0 flex-1 pt-[calc(4rem+env(safe-area-inset-top))] pb-[calc(4rem+env(safe-area-inset-bottom))] lg:ml-[250px] lg:pt-0 lg:pb-0">

          <Outlet />

        </main>

      </div>

    </div>
  );
}