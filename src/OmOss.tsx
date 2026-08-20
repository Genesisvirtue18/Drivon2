import { motion } from "framer-motion";
import { Reveal } from "./Shared";
import { images, teacherInfo, updates } from "./store";

export function OmOss() {
  return (
    <div className="bg-white text-[#111]">
      <section className="grid min-h-[90svh] pt-[72px] lg:grid-cols-2 md:pt-[82px]">
        <div className="flex flex-col justify-center px-5 py-20 md:px-10 lg:px-[6vw]">
          <Reveal>
            <p className="section-kicker text-[#111]/55">OM DRIVEON</p>
            <h1 className="mt-6 text-[clamp(2.25rem,5vw,4.2rem)] font-medium leading-[0.96] tracking-[-0.05em]">
              Körkort är frihet.
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-[#111]/72">
              Vi hjälper dig ta körkort på ett tryggt, roligt och effektivt sätt. Med engagerade lärare och individanpassad undervisning skapar vi en resa som passar dig.
            </p>
          </Reveal>
          <Reveal className="mt-16 border-t border-[#111]/10 pt-8">
            <blockquote className="text-lg font-medium tracking-[-0.02em] italic md:text-xl">
              "Jag kände mig trygg från första lektionen till körprovet."
            </blockquote>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="font-semibold text-sm">Elevomdöme</p>
                <p className="text-xs text-[#111]/55">DriveOn Trafikskola AB</p>
              </div>
                <span className="text-2xl font-medium tracking-[-0.05em]">
                4.9<span className="text-sm">/5</span>
              </span>
            </div>
          </Reveal>
          <Reveal className="mt-14 border-t border-[#111]/10 pt-8">
            <p className="section-kicker text-[#111]/55">UPPDATERINGAR</p>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[#111]/70">
              {updates.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div className="relative min-h-[50svh] overflow-hidden bg-[#f7f7f5] lg:min-h-full">
          <motion.img
            src={images.freedom}
            alt="Glad förare"
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </section>

      <section className="border-t border-[#111]/10 bg-[#f7f7f5] px-5 py-20 text-[#111] md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-8 lg:grid-cols-3">
          {teacherInfo.map((teacher) => (
            <Reveal key={teacher.name} className="border border-[#111]/10 bg-white p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#111]/45">LÄRARE</p>
              <h2 className="mt-4 text-xl font-medium tracking-[-0.03em]">{teacher.name}</h2>
              <p className="mt-2 text-sm font-semibold text-[#111]/55">{teacher.role}</p>
              <p className="mt-5 text-sm leading-7 text-[#111]/68">{teacher.bio}</p>
              <p className="mt-6 text-sm leading-7 text-[#111]/55">
                <span className="font-semibold">Språk:</span> {teacher.languages}
              </p>
            </Reveal>
          ))}
          <Reveal className="border border-[#111]/10 bg-white p-8 lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#111]/45">VÅRT FOKUS</p>
            <h2 className="mt-4 text-xl font-medium tracking-[-0.03em] md:text-[1.9rem]">Trygghet, teknik och tempo som passar dig.</h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#111]/68">
              Vi kombinerar moderna bilar, onlineförberedelser och tydliga mål så att du får en utbildning som känns enkel att följa och lätt att bygga vidare på.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
