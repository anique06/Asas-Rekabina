"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";


type NavItem = { label: string; href: string };
const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact Us", href: "#contact" },
];

// Modern multi-layered glass with top specular edge highlight
const GLASS =
  "bg-white/85 supports-[backdrop-filter]:bg-white/75 ring-1 ring-slate-900/10 shadow-[0_8px_30px_rgb(15,23,42,0.18),inset_0_1px_0_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150";
const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 focus-visible:ring-offset-2";

const SPRING = "cubic-bezier(0.22, 1.35, 0.36, 1)";
const SMOOTH = "cubic-bezier(0.22, 1, 0.36, 1)";

// Module-level flag ensures entrance animation runs ONLY once per app lifecycle
let hasPlayedIntro = false;

interface NavBarProps {
  currentPath?: string;
  onNavigate?: (href: string) => void;
}

export default function NavBar({ currentPath = "#hero", onNavigate }: NavBarProps) {
  const [activePath, setActivePath] = useState(currentPath);
  const [entered, setEntered] = useState(hasPlayedIntro);
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  // Sync if parent router updates currentPath
  useEffect(() => {
    setActivePath(currentPath);
  }, [currentPath]);
  useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActivePath(`#${entry.target.id}`);
      });
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );

  NAV_ITEMS.forEach(({ href }) => {
    const section = document.querySelector(href);
    if (section) observer.observe(section);
  });

  return () => observer.disconnect();
}, []);

  // Sliding pill measurement
  const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const listRef = useRef<HTMLUListElement>(null);
  const [pos, setPos] = useState({ left: 0, width: 0 });
  const [indicatorReady, setIndicatorReady] = useState(false);
  const [animateIndicator, setAnimateIndicator] = useState(hasPlayedIntro);

  const lastY = useRef(0);
  const target = hovered ?? activePath;
  const visible = entered && !collapsed;

  const measure = useCallback(() => {
    const el = itemRefs.current[target];
    if (el && el.offsetWidth > 0) {
      setPos({ left: el.offsetLeft, width: el.offsetWidth });
      setIndicatorReady(true);
    } else {
      setIndicatorReady(false);
    }
  }, [target]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const ro = new ResizeObserver(measure);
    if (listRef.current) ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [measure]);

  // Trigger entrance animation ONLY on first visit
  useEffect(() => {
    if (hasPlayedIntro) return;

    const id = requestAnimationFrame(() => {
      hasPlayedIntro = true;
      setEntered(true);
      requestAnimationFrame(() => setAnimateIndicator(true));
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Scroll collapse, Escape key, and breakpoint cleanup
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y <= 60) {
        setCollapsed(false);
      } else if (y > lastY.current + 10 && !menuOpen) {
        setCollapsed(true);
        setHovered(null);
      }
      lastY.current = y;
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [menuOpen]);

  // Client-side navigation handler (prevents full page reload & animation replay)
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    // Allow normal browser behavior for Cmd/Ctrl+click or middle click
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;

    
    setActivePath(href);
    setMenuOpen(false);
    onNavigate?.(href);
  };

  const hiddenCls =
    "pointer-events-none invisible -translate-y-4 scale-[0.97] opacity-0";
  const shownCls = "translate-y-0 scale-100 opacity-100";
  const motion = "transition-all duration-500 motion-reduce:transition-none";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 mx-auto max-w-6xl pt-[max(0.75rem,env(safe-area-inset-top))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] sm:pl-[max(1.25rem,env(safe-area-inset-left))] sm:pr-[max(1.25rem,env(safe-area-inset-right))]">
      {/* Main Floating Pill */}
      <div
        className={`pointer-events-auto w-full origin-top ${motion} ${
          visible ? shownCls : hiddenCls
        }`}
        style={{ transitionTimingFunction: SMOOTH }}
      >
        <nav
          aria-label="Main"
          className={`flex items-center justify-between rounded-full py-1.5 pl-4 pr-1.5 sm:pl-6 lg:grid lg:grid-cols-[1fr_auto_1fr] ${GLASS}`}
        >
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, "/")}
            className={`group flex items-center gap-2.5 justify-self-start rounded-full py-1 pr-2 ${FOCUS}`}
          >
            <span className="relative flex size-7 items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <span className="size-2.5 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-300" />
            </span>
            <span className="text-xs font-bold tracking-tight text-slate-900">
              ASAS REKABINA SDN BHD
            </span>
          </a>

          {/* Desktop Links with Sliding Pill */}
          <ul
            ref={listRef}
            onPointerLeave={() => setHovered(null)}
            className="relative hidden items-center gap-1 lg:flex"
          >
            {/* Active / Hover Pill */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-slate-900 shadow-[0_2px_10px_rgba(15,23,42,0.2)] motion-reduce:transition-none"
              style={{
                width: pos.width,
                transform: `translateX(${pos.left}px)`,
                opacity: indicatorReady ? 1 : 0,
                transition: animateIndicator
                  ? `transform 450ms ${SPRING}, width 450ms ${SPRING}, opacity 200ms ease`
                  : "none",
              }}
            />

            {NAV_ITEMS.map(({ label, href }, i) => {
              const isHighlighted = target === href;
              return (
                <li
                  key={href}
                  ref={(el) => {
                    itemRefs.current[href] = el;
                  }}
                  onPointerEnter={(e) =>
                    e.pointerType === "mouse" && setHovered(href)
                  }
                  onFocus={() => setHovered(href)}
                  onBlur={() => setHovered(null)}
                  className={`relative z-10 transition-all duration-500 motion-reduce:transition-none ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-1.5 opacity-0"
                  }`}
                  style={{
                    transitionTimingFunction: SMOOTH,
                    transitionDelay: visible ? `${80 + i * 45}ms` : "0ms",
                  }}
                >
                  <a
  href={href}
  onClick={(e) => handleLinkClick(e, href)}
  aria-current={activePath === href ? "page" : undefined}
  className={`flex min-h-9 items-center rounded-full px-4 text-[13px] font-medium tracking-tight transition-colors duration-200 ${FOCUS} ${
    isHighlighted
      ? "text-white"
      : "text-slate-600 hover:text-slate-900"
  }`}
>
  {label}
</a>
                </li>
              );
            })}
          </ul>

          {/* Right Action + Mobile Hamburger Button */}
          <div className="flex items-center gap-1.5 justify-self-end">
           

            {/* Mobile Trigger (Self-contained SVG — always visible below lg) */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
              className={`flex size-10 items-center justify-center rounded-full text-slate-800 transition-colors hover:bg-slate-900/5 active:bg-slate-900/10 lg:hidden ${FOCUS}`}
            >
              <span className="relative flex size-5 items-center justify-center">
                <span
                  className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-all duration-300 ${
                    menuOpen ? "rotate-45" : "-translate-y-1.5"
                  }`}
                />
                <span
                  className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-all duration-200 ${
                    menuOpen ? "scale-x-0 opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute h-[1.75px] w-4 rounded-full bg-current transition-all duration-300 ${
                    menuOpen ? "-rotate-45" : "translate-y-1.5"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Drawer */}
        <div
          id="mobile-menu"
          className={`mt-2 origin-top rounded-3xl p-2 lg:hidden ${GLASS} ${motion} ${
            menuOpen && visible ? shownCls : hiddenCls
          }`}
          style={{ transitionTimingFunction: SMOOTH }}
        >
          <ul className="space-y-0.5">
            {NAV_ITEMS.map(({ label, href }, i) => {
              const active = activePath === href;
              return (
                <li
                  key={href}
                  style={{
                    transitionDelay: menuOpen ? `${i * 35}ms` : "0ms",
                  }}
                  className={`transition-all duration-300 ${
                    menuOpen
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-1 opacity-0"
                  }`}
                >
                  <a
                    href={href}
                    onClick={(e) => handleLinkClick(e, href)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-11 items-center justify-between rounded-2xl px-4 text-sm font-medium tracking-tight transition-colors ${FOCUS} ${
                      active
                        ? "bg-slate-900 text-white shadow-sm"
                        : "text-slate-700 hover:bg-slate-900/5 active:bg-slate-900/10"
                    }`}
                  >
                    <span>{label}</span>
                    {active && (
                      <span className="size-1.5 rounded-full bg-sky-400" />
                    )}
                  </a>
                </li>
              );
            })}
            
          </ul>
        </div>
      </div>

      {/* Collapsed Floating Re-open Pill */}
      <button
        type="button"
        aria-label="Show navigation"
        onClick={() => setCollapsed(false)}
        className={`fixed right-[max(0.75rem,env(safe-area-inset-right))] top-[max(0.75rem,env(safe-area-inset-top))] flex size-11 items-center justify-center rounded-full text-slate-800 hover:scale-105 active:scale-95 sm:right-[max(1.25rem,env(safe-area-inset-right))] ${GLASS} ${motion} ${FOCUS} ${
          collapsed
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none invisible scale-75 opacity-0"
        }`}
        style={{ transitionTimingFunction: SPRING }}
      >
        <svg
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M4 8h16M4 16h16" />
        </svg>
      </button>
    </header>
  );
}
