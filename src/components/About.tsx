import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

/** Bolds the name where it first appears in the bio. */
const withName = (text: string) => {
  const i = text.indexOf(site.name);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <span className="font-medium text-foreground">{site.name}</span>
      {text.slice(i + site.name.length)}
    </>
  );
};

const About = () => (
  <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
    <div className="shell">
      <SectionHeading index="01" label="About" id="about-title" title="About" />

      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
        {profile.bio.map((para, i) => (
          <p key={i}>{i === 0 ? withName(para) : para}</p>
        ))}
      </div>
    </div>
  </section>
);

export default About;
