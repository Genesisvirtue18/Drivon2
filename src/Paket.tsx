import { useOutletContext } from "react-router-dom";
import { Arrow, Reveal } from "./Shared";
import { packages } from "./store";

export function Paket() {
  const { openBooking } = useOutletContext<{ openBooking: (packageName?: string) => void }>();

  return (
    <div className="bg-white px-5 pb-24 pt-32 text-[#111] md:px-10 md:pb-40 md:pt-48">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="section-kicker text-[#111]/45">VÅRA PAKET</p>
            <h1 className="mt-6 text-[clamp(2.25rem,5.6vw,4.6rem)] font-medium leading-[0.96] tracking-[-0.055em]">
              Kör smartare.
              <br />
              <span className="text-[#111]/35">Ta rätt steg.</span>
            </h1>
          </div>
          <p className="max-w-sm text-base leading-7 text-[#111]/62">
            Alla paket innehåller riskutbildning, digital teori och en tydlig plan för att ta dig hela vägen till körkortet.
          </p>
        </Reveal>

        <div className="mt-20 border-t border-[#111]/10 bg-[#f7f7f5] md:mt-28">
          {packages.map((item, index) => (
            <Reveal
              key={item.name}
              delay={index * 0.08}
              className="group grid cursor-pointer gap-6 border-b border-[#111]/10 px-4 py-8 transition-colors hover:bg-black/[0.02] md:grid-cols-12 md:items-center md:py-12"
              onClick={() => openBooking(item.name)}
            >
              <span className="text-xs font-semibold text-[#111]/40 md:col-span-1">0{index + 1}</span>
              <div className="md:col-span-3">
                <h3 className="text-xl font-medium tracking-[-0.03em] md:text-[1.85rem]">{item.name}</h3>
                <p className="mt-2 text-sm text-[#111]/55">{item.lessons}</p>
              </div>
              <p className="max-w-sm text-sm leading-6 text-[#111]/62 md:col-span-4">{item.note}</p>
              <p className="text-xl font-medium tracking-[-0.03em] md:col-span-3 md:text-right">{item.price}</p>
              <Arrow className="h-7 w-7 text-[#111] transition-transform group-hover:translate-x-2 md:col-span-1 md:ml-auto" />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.3}>
          <p className="mt-6 text-xs font-medium text-[#111]/40">Boka online eller ring oss under kontorstid för att få hjälp att välja rätt paket.</p>
        </Reveal>
      </div>
    </div>
  );
}
