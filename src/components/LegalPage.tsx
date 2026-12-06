import { PageHero } from "./Blocks";
import { site } from "@/config/site";

// PLACEHOLDER legal text. Have these pages reviewed by a lawyer before launch.
export function LegalPage({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <>
      <PageHero title={title} lead={`Draft placeholder. ${site.legalName} will publish the final version before launch.`} />
      <section className="section">
        <div className="container prose">
          {sections.map(([h, p]) => (
            <div key={h}><h2 style={{ fontSize: "1.3rem" }}>{h}</h2><p>{p}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
