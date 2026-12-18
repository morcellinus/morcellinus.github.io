import { Fragment } from "react";
import { type Publication, publications, scholar } from "@/lib/profile";

const categories = {
  Conference: "conference",
  Preprint: "preprint",
  "Tech Report": "report",
  Journal: "journal",
};

export function Legend({ journals = false }: { journals?: boolean }) {
  return (
    <ul className="legend" aria-label="Publication types">
      {Object.entries(categories).map(([name, color]) =>
        (journals || name !== "Journal") && <li key={name}><span className={color} />{name}</li>
      )}
    </ul>
  );
}

function Authors({ authors, contribution }: Publication) {
  return (
    <div>
      {authors.map((author, index) => (
        <Fragment key={author}>
          {index > 0 && (index < authors.length - 1 ? ", " : authors.length === 2 ? " and " : ", and ")}
          {author === "Jinmo Lee" ? <span className="my-name">{author}</span> : author}
          {contribution?.names.includes(author) && <sup>{contribution.symbol}</sup>}
        </Fragment>
      ))}
    </div>
  );
}

const external = { target: "_blank", rel: "noopener noreferrer" };

export function PaperList({ papers }: { papers: Publication[] }) {
  return (
    <ol className="paper-list">
      {papers.map((p) => {
        const links = { OpenReview: p.review, [p.review ? "arXiv" : "Paper"]: p.paper, Code: p.code, Weights: p.weights, Supplement: p.supplement };
        const target = p.review ?? p.paper ?? p.code;
        const badge = <span className={`badge ${categories[p.type]}`}>{p.badge}</span>;
        return (
          <li key={p.id} id={p.id} className="paper-row">
            <div>
              {p.conference ? <a href={p.conference} {...external}>{badge}</a> : badge}
            </div>
            <div>
              <h3 className="paper-title">
                {target ? <a href={target} {...external}>{p.title}</a> : p.title}
              </h3>
              <Authors {...p} />
              <div><em>{p.venue}</em>, {p.year}</div>
              {p.note && <div>{p.note}</div>}
              {p.contribution && <div>{p.contribution.symbol} {p.contribution.label}</div>}
              {target && (
                <div className="paper-links">
                  {Object.entries(links).map(([label, url]) =>
                    url && <a key={label} href={url} {...external}>{label}</a>
                  )}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function Publications() {
  const years = Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a);
  return (
    <article id="publications">
      <h1>Publications</h1>
      <p className="description">Publications in reverse chronological order.</p>
      <p>See also <a href={scholar} {...external}>Google Scholar</a>.</p>
      <Legend journals />
      {years.map((year) => (
        <section key={year}>
          <h2 className="year">{year}</h2>
          <PaperList papers={publications.filter((p) => p.year === year)} />
        </section>
      ))}
    </article>
  );
}
