import SectionHeading from "@/components/SectionHeading";
import { showTinkering, tinkering } from "@/data/tinkering";

/** Photo strip of side experiments. Hidden until src/data/tinkering.ts has photos and the flag is on. */
const Tinkering = () => {
  if (!showTinkering || tinkering.length === 0) return null;

  return (
    <section id="tinkering" aria-labelledby="tinkering-title" className="border-t border-border py-24 md:py-32">
      <div className="shell">
        <SectionHeading id="tinkering-title" title="Things I'm tinkering with" />
        <ul className="flex gap-5 overflow-x-auto pb-2">
          {tinkering.map((t) => (
            <li key={t.src} className="w-64 shrink-0">
              <img
                src={t.src}
                alt={t.alt}
                width={512}
                height={384}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-md object-cover"
              />
              <p className="mt-2 text-sm text-muted-foreground">{t.caption}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Tinkering;
