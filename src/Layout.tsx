import { CSSProperties, FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Logo, Arrow } from "./Shared";
import { company, navItems, packages } from "./store";

export function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("Startpaketet");
  const [submitted, setSubmitted] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [location.pathname]);

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 40));

  useEffect(() => {
    document.body.style.overflow = menuOpen || bookingOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, bookingOpen]);

  const openBooking = (packageName?: string) => {
    if (typeof packageName === "string") setSelectedPackage(packageName);
    setSubmitted(false);
    setMenuOpen(false);
    setBookingOpen(true);
  };

  const submitBooking = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const isHome = location.pathname === "/";
  const headerLight = isHome && !scrolled && !menuOpen;

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111] selection:bg-[#111] selection:text-white">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled && !menuOpen ? "bg-white/90 shadow-[0_1px_0_rgba(0,0,0,.08)] backdrop-blur-xl" : "bg-transparent"
        }`}
        style={headerLight ? { color: "#ffffff" } : undefined}
      >
        <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-5 md:h-[82px] md:px-10">
          <Logo light={headerLight} />
          <nav className="hidden items-center gap-9 text-[12px] font-medium tracking-[0.08em] lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                className={`nav-link ${headerLight ? "text-white hover:text-white" : "text-[#111]/75 hover:text-[#111]"}`}
                to={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => openBooking()}
              className={`hidden px-6 py-3 text-[11px] font-semibold tracking-[0.12em] transition-colors sm:block ${
                headerLight
              ? "border border-white/30 bg-transparent text-white hover:bg-white/10"
              : "border border-[#111]/15 bg-white text-[#111] hover:bg-black/[0.03]"
            }`}
          >
              BOKA TID
            </button>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className={`relative z-50 grid h-11 w-11 place-items-center ${headerLight ? "text-white" : "text-[#111]"}`}
              aria-label={menuOpen ? "Stang meny" : "Oppna meny"}
            >
              <span className="relative block h-3.5 w-6">
                <span className={`absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-300 ${menuOpen ? "translate-y-[6px] rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-px w-6 bg-current transition-transform duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
            <motion.div
              className="fixed inset-0 z-40 bg-white px-5 pt-28 text-[#111] md:px-10 md:pt-36"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mx-auto flex h-full max-w-[1500px] flex-col justify-between pb-10">
              <nav className="flex flex-col">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.22 + i * 0.09, duration: 0.6 }}
                  >
                    <Link
                      to={item.href}
                      className="group flex items-center justify-between border-b border-[#111]/10 py-5 text-[clamp(1.75rem,4.8vw,3.8rem)] font-medium leading-none tracking-[-0.05em]"
                    >
                      {item.label}
                      <Arrow className="h-8 w-8 -rotate-45 transition-transform group-hover:rotate-0 md:h-14 md:w-14" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="flex flex-wrap items-end justify-between gap-5 text-xs tracking-wide text-[#111]/60">
                <p>{company.address}</p>
                <button className="font-semibold text-[#111]" onClick={() => openBooking()}>
                  BOKA DIN FORSTA LEKTION
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        <Outlet context={{ openBooking }} />
      </main>

      <footer className="border-t border-[#111]/10 bg-white px-5 pb-8 pt-20 text-[#111] md:px-10 md:pt-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid gap-12 border-b border-[#111]/10 pb-16 md:grid-cols-12">
            <div className="md:col-span-5">
              <Logo />
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm md:col-span-5 md:col-start-8">
              <div className="flex flex-col gap-4 text-[#111]/65">
                <p className="mb-1 font-semibold text-[#111]">Hitta</p>
                {navItems.map((item) => (
                  <Link key={item.href} to={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-4 text-[#111]/65">
                <p className="mb-1 font-semibold text-[#111]">Kontakt</p>
                <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a>
                <a href={`mailto:${company.email}`}>{company.email}</a>
                <p>{company.address}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-5 py-8 text-[11px] tracking-wide text-[#111]/45 md:flex-row md:items-center md:justify-between">
            <p>© 2026 {company.name}</p>
            <div className="flex gap-7">
              <a href={`tel:${company.phone}`}>Ring oss</a>
              <a href={`mailto:${company.email}`}>E-post</a>
              <a href="/paket">Kurser</a>
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {bookingOpen && (
          <motion.div
            className="fixed inset-0 z-[80] flex justify-end bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.currentTarget === e.target && setBookingOpen(false)}
          >
            <motion.aside
              className="h-full w-full overflow-y-auto bg-white p-5 pt-6 text-[#111] md:max-w-[620px] md:p-10"
              style={
                {
                  "--field-label-color": "rgb(17 17 17 / 55%)",
                  "--field-input-color": "#111111",
                  "--field-border-color": "rgb(17 17 17 / 20%)",
                  "--field-focus-color": "#111111",
                  "--field-placeholder-color": "rgb(17 17 17 / 32%)",
                } as CSSProperties
              }
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.58, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button onClick={() => setBookingOpen(false)} className="grid h-11 w-11 place-items-center border border-[#111]/15">
                  <span className="relative h-5 w-5">
                    <span className="absolute left-0 top-2.5 h-px w-5 rotate-45 bg-[#111]" />
                    <span className="absolute left-0 top-2.5 h-px w-5 -rotate-45 bg-[#111]" />
                  </span>
                </button>
              </div>
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div key="form" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
                    <p className="section-kicker mt-20 text-[#111]/55">BOKNINGSFORFRAGAN</p>
                    <h2 className="mt-5 text-[clamp(2rem,4.2vw,3.2rem)] font-medium leading-[0.96] tracking-[-0.05em]">Boka din forsta korning.</h2>
                    <p className="mt-6 max-w-md leading-6 text-[#111]/65">
                      Fyll i dina uppgifter sa hor vi av oss och hittar en tid som passar dig.
                    </p>
                    <form onSubmit={submitBooking} className="mt-12 space-y-7">
                      <label className="field-label text-[#111]/55">
                        Namn
                        <input className="field-input" name="name" required placeholder="Ditt for- och efternamn" />
                      </label>
                      <label className="field-label text-[#111]/55">
                        Telefon
                        <input className="field-input" name="phone" type="tel" required placeholder="070-000 00 00" />
                      </label>
                      <label className="field-label text-[#111]/55">
                        E-post
                        <input className="field-input" name="email" type="email" required placeholder="namn@exempel.se" />
                      </label>
                      <label className="field-label text-[#111]/55">
                        Jag ar intresserad av
                        <select className="field-input appearance-none bg-transparent" value={selectedPackage} onChange={(e) => setSelectedPackage(e.target.value)}>
                          {packages.map((p) => (
                            <option key={p.name} className="text-[#111]">
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </label>
                      <button type="submit" className="group flex w-full items-center justify-between border border-[#111] bg-[#111] px-7 py-5 text-xs font-semibold tracking-[0.12em] text-white transition-colors hover:bg-black/90">
                        SKICKA FORFRAGAN <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div key="thanks" className="flex min-h-[75vh] flex-col justify-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="mb-8 grid h-16 w-16 place-items-center rounded-full bg-[#111] text-white">
                      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none">
                        <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="1.8" />
                      </svg>
                    </div>
                    <p className="section-kicker text-[#111]/55">FORFRAGAN SKICKAD</p>
                    <h2 className="mt-5 text-[clamp(2.1rem,4.4vw,3.4rem)] font-medium leading-[0.96] tracking-[-0.05em] text-[#111]">Vi hors snart.</h2>
                    <p className="mt-7 max-w-sm leading-6 text-[#111]/65">
                      Tack! Vi kontaktar dig inom en arbetsdag for att boka din forsta korning.
                    </p>
                    <button onClick={() => setBookingOpen(false)} className="mt-10 w-fit border-b border-[#111] pb-1 text-xs font-semibold tracking-[0.12em]">
                      STANG
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
