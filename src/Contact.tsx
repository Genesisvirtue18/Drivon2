import { Arrow, Reveal } from "./Shared";
import { company } from "./store";

export function Contact() {
  return (
    <div className="bg-white px-5 pb-24 pt-32 text-[#111] md:px-10 md:pb-40 md:pt-48">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <p className="section-kicker text-[#111]/45">HOR AV DIG</p>
          <h1 className="mt-6 text-[clamp(2.25rem,5vw,4.2rem)] font-medium leading-[0.96] tracking-[-0.05em]">Kontakt.</h1>
          <p className="mt-5 max-w-2xl text-base leading-6 text-[#111]/65">
            Ring oss, mejla eller boka direkt om du vill börja din utbildning hos DriveOn Trafikskola AB.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-16 md:grid-cols-2 md:mt-24">
          <Reveal delay={0.1}>
            <h2 className="mb-6 text-lg font-medium md:text-xl">Skicka ett meddelande</h2>
            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Meddelande skickat!");
              }}
            >
              <label className="field-label">Namn<input className="field-input" required placeholder="Ditt namn" /></label>
              <label className="field-label">E-post<input className="field-input" type="email" required placeholder="din@epost.se" /></label>
              <label className="field-label">Meddelande<textarea className="field-input resize-none" rows={4} required placeholder="Hur kan vi hjalpa dig?" /></label>
              <button type="submit" className="group flex w-full items-center justify-between border border-[#111] bg-[#111] px-7 py-5 text-xs font-semibold tracking-[0.12em] text-white hover:bg-black/90">
                SKICKA <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.2} className="flex flex-col gap-10 md:border-l md:border-[#111]/10 md:pl-10">
            <div>
              <h3 className="mb-2 text-sm font-semibold tracking-[0.1em] text-[#111]/50">TELEFON</h3>
              <a href={`tel:${company.phone}`} className="text-lg font-medium hover:text-[#111]/70 transition-colors md:text-xl">
                {company.phoneDisplay}
              </a>
            </div>
            <div>
              <h3 className="mb-2 text-sm font-semibold tracking-[0.1em] text-[#111]/50">E-POST</h3>
              <a href={`mailto:${company.email}`} className="text-lg font-medium hover:text-[#111]/70 transition-colors md:text-xl">
                {company.email}
              </a>
            </div>
            <div>
              <h3 className="mb-2 text-sm font-semibold tracking-[0.1em] text-[#111]/50">BESOKSADRESS</h3>
              <p className="text-base leading-relaxed font-medium">{company.address}</p>
            </div>
            <div>
              <h3 className="mb-2 text-sm font-semibold tracking-[0.1em] text-[#111]/50">OPPETTIDER</h3>
              <p className="text-base leading-relaxed font-medium">{company.hours}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
