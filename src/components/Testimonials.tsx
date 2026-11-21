import { testimonials } from "@/content/testimonials";

const month = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });

export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="sec tem" id="temoignages">
      <div className="wrap">
        <h2 className="d h2">Ce qu&apos;ils en disent</h2>
        <p className="tem-note">Avis de clients, recueillis en fin de projet et publiés avec leur accord.</p>
        <ul className="quotes">
          {testimonials.map(t => (
            <li key={`${t.date}-${t.name}`}>
              <figure>
                <p className="stars" role="img" aria-label={`Note : ${t.rating} sur 5`}>{"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}</p>
                <blockquote>{t.quote}</blockquote>
                <figcaption>{t.name}{t.role && `, ${t.role}`} · <time dateTime={t.date}>{month.format(new Date(t.date))}</time></figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
