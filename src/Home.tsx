import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useOutletContext } from "react-router-dom";
import { Arrow, Reveal } from "./Shared";
import { company, galleryImages, heroStats, images, services, theoryQuestions, testimonials, updates } from "./store";

export function Home() {
  const { openBooking } = useOutletContext<{ openBooking: () => void }>();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 900], [0, 160]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0.15]);
  const [openQuestionIndex, setOpenQuestionIndex] = useState<number | null>(0);

  return (
    <>
      <section className="relative flex min-h-[94svh] items-end overflow-hidden  text-white">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <img src={images.hero} alt="Körning på väg" className="h-full w-full object-cover object-[58%_center]  " />
        </motion.div>
        {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_35%),linear-gradient(to_bottom,rgba(11,15,20,0.18),rgba(11,15,20,0.72),rgba(11,15,20,0.94))]" /> */}

        <motion.div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 pb-16 pt-32 md:px-10" style={{ opacity: heroOpacity }}>
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}>
            <p className="mb-3 text-[12px] font-semibold tracking-[0.34em] text-white/70">KORKORT - FRIHETEN VANTAR PA DIG!</p>
            <h1 className="text-[clamp(3rem,10vw,8.5rem)] font-semibold leading-[0.8] tracking-[-0.075em] text-white">DriveOn</h1>
            <div className="mt-8 flex flex-col justify-between gap-7 border-t border-white/15 pt-6 md:flex-row md:items-end">
              <div>
                <h2 className="text-[clamp(1.45rem,2.8vw,2.5rem)] font-medium tracking-[-0.035em] text-white">Ta körkort på ett tryggt sätt.</h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-white/72 md:text-base">
                  Engagerade lärare, moderna utbildningsbilar och individanpassad undervisning i Västra Frölunda.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button onClick={() => openBooking()} className="group flex min-w-48 items-center justify-between border border-white bg-white px-6 py-4 text-xs font-semibold tracking-[0.1em] text-[#0b0f14] transition-colors hover:bg-white/90">
                  BOKA TID <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
                <a href={`tel:${company.phone}`} className="group flex min-w-48 items-center justify-between border border-white/20 px-6 py-4 text-xs font-semibold tracking-[0.1em] text-white transition-colors hover:bg-white/10">
                  RING OSS <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="border-y border-[#111]/10 bg-white px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {heroStats.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.08} className="flex flex-col border-l border-[#111]/10 pl-6">
            <span className="text-3xl font-medium tracking-[-0.04em] text-[#111] md:text-4xl">{item.stat}</span>
              <span className="mt-2 text-sm font-medium text-[#111]/60">{item.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-16 text-[#111] md:px-10 md:py-24">
  <div className="mx-auto max-w-[1300px]">
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold tracking-[0.2em]">
        BILDGALLERI
      </p>

      <p className="mt-3 text-sm italic text-[#111]/70">
        Se bilder från vår körskola och våra elever
      </p>

      <div className="mx-auto mt-5 h-px w-40 bg-[#111]/20" />
    </Reveal>

    <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
      {galleryImages.slice(0, 8).map((image, index) => (
        <figure
          key={index}
          className="group mb-4 break-inside-avoid overflow-hidden border border-[#111]/10 bg-white shadow-[0_8px_22px_rgba(17,17,17,0.12)]"
        >
          <img
            src={image}
            alt={`DriveOn körskola galleri ${index + 1}`}
            loading="lazy"
            className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </figure>
      ))}
    </div>
  </div>
</section>

      <section className="bg-white px-5 py-24 text-[#111] md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <p className="section-kicker text-[#111]/55">OM DRIVEON</p>
            <h2 className="mt-8 max-w-5xl text-[clamp(2.1rem,4.8vw,4.4rem)] font-medium leading-[0.96] tracking-[-0.045em]">
              Vi gör vägen till körkortet trygg, tydlig och effektiv.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-10 border-t border-[#111]/10 pt-8 md:grid-cols-12 md:gap-8">
            <Reveal className="md:col-span-4">
                <p className="max-w-sm text-base leading-6 text-[#111]/70">
                Från första provlektionen till körkortet bygger vi en plan som passar din erfarenhet, din kalender och ditt tempo.
              </p>
            </Reveal>
            <div className="md:col-span-7 md:col-start-6">
              {[
                ["01", "Börja rätt", "Boka en första lektion och få en ärlig bild av ditt nuläge."],
                ["02", "Bygg upp trygghet", "Kombinera körlektioner, teori och riskutbildning i rätt takt."],
                ["03", "Kör självständigt", "Vi guidar dig tills du är redo att köra säkert på egen hand."],
              ].map(([number, title, copy], index) => (
                <Reveal
                  key={number}
                  delay={index * 0.08}
                  className="grid grid-cols-[45px_1fr] gap-4 border-b border-[#111]/10 py-7 md:grid-cols-[80px_1fr_1fr] md:py-9"
                >
                  <span className="text-xs tabular-nums text-[#111]/40">{number}</span>
                  <h3 className="text-lg font-medium tracking-[-0.03em] md:text-xl">{title}</h3>
                  <p className="col-start-2 mt-1 max-w-xs text-sm leading-6 text-[#111]/60 md:col-start-3 md:mt-0">{copy}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f5] px-5 py-24 text-[#111] md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <p className="section-kicker text-[#111]/55">VÅRA TJÄNSTER</p>
            <h2 className="mt-6 text-[clamp(1.95rem,4.2vw,3.8rem)] font-medium leading-[0.96] tracking-[-0.04em]">Kurser som matchar verkligheten.</h2>
            <p className="mt-4 max-w-2xl text-base text-[#111]/65">
              DriveOn erbjuder riskutbildningar, handledarkurs och intensivkurs för dig som vill komma snabbare och säkrare fram.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.07} className="flex h-full flex-col justify-between border border-[#111]/10 bg-white p-6 shadow-[0_12px_40px_rgba(11,15,20,0.05)]">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-medium tracking-[-0.03em]">{service.title}</h3>
                    <span className="text-sm font-semibold text-[#111]/55">{service.price}</span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-[#111]/68">{service.note}</p>
                </div>
                <button onClick={() => openBooking()} className="mt-8 flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#111]">
                  BOKA <Arrow className="h-4 w-4" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 text-[#111] md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <p className="section-kicker text-[#111]/55">POPULÄRA PAKET</p>
            <h2 className="mt-6 text-[clamp(1.95rem,4.2vw,3.8rem)] font-medium leading-[0.96] tracking-[-0.04em]">Kompletta körpaket för olika behov.</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 xl:grid-cols-3">
            {[
              "Startpaketet - 5 x 40 min körlektioner, risk 1 & 2, digitala teorifrågor.",
              "Smartpaketet - 10 x 40 min körlektioner, risk 1 & 2, digitala teorifrågor.",
              "Maxpaketet - 15 x 40 min körlektioner, risk 1 & 2, digitala teorifrågor.",
            ].map((copy, index) => (
              <Reveal key={copy} delay={index * 0.08} className="border border-[#111]/10 bg-[#f7f7f5] p-8">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#111]/45">0{index + 1}</p>
                <h3 className="mt-5 text-xl font-medium tracking-[-0.03em]">{copy.split(" - ")[0]}</h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-[#111]/68">{copy.split(" - ")[1]}</p>
                <button onClick={() => openBooking()} className="mt-8 text-xs font-semibold tracking-[0.12em] text-[#111]">
                  VALJ PAKET
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f5] px-5 py-24 text-[#111] md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="section-kicker text-[#111]/55">VANLIGA FRÅGOR</p>
              <h2 className="mt-6 text-[clamp(1.75rem,3.8vw,3.2rem)] font-medium leading-[0.96] tracking-[-0.04em]">Svar på det elever oftast undrar över.</h2>
              <p className="mt-4 text-base text-[#111]/65">Här är några av de vanligaste frågorna om körkort, handledarkurs och utbildning hos DriveOn.</p>
            </Reveal>
            <Reveal delay={0.15} className="mt-10 border border-[#111]/10 bg-white p-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#111]/45">UPPDATERINGAR</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[#111]/72">
                {updates.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-[#111]/10">
              {theoryQuestions.map((item, index) => (
                <Reveal key={item.q} delay={index * 0.05}>
                  <div className="border-b border-[#111]/10">
                    <button className="flex w-full items-center justify-between py-6 text-left" onClick={() => setOpenQuestionIndex(openQuestionIndex === index ? null : index)}>
                      <h3 className="pr-8 text-base font-medium tracking-[-0.02em] md:text-lg">{item.q}</h3>
                      <span className="flex-shrink-0 text-2xl text-[#111]/45">{openQuestionIndex === index ? "−" : "+"}</span>
                    </button>
                    <motion.div
                      initial={false}
                      animate={{ height: openQuestionIndex === index ? "auto" : 0, opacity: openQuestionIndex === index ? 1 : 0 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-8 leading-relaxed text-[#111]/68">{item.a}</p>
                    </motion.div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 text-[#111] md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <p className="section-kicker text-[#111]/55">OMDÖMEN</p>
            <h2 className="mt-6 text-[clamp(1.95rem,4.2vw,3.8rem)] font-medium leading-[0.96] tracking-[-0.04em]">Elever som känner sig trygga kör bättre.</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.08} className="border border-[#111]/10 bg-[#f7f7f5] p-7">
                <p className="text-sm leading-7 text-[#111]/72">{item.quote}</p>
                <p className="mt-6 text-xs font-semibold tracking-[0.16em] text-[#111]/45">{item.name}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
