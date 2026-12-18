import { awards, talks, teaching } from "@/lib/profile";

export const metadata = { title: "Achievements" };

export default function AchievementsPage() {
  return (
    <section className="page-stack">
      <h1 className="section-title">Achievements</h1>
      <section aria-labelledby="awards">
        <h2 id="awards" className="year">Honors and Awards</h2>
        <ul className="activities">
          {awards.map((award) => (
            <li key={award.title} className="activity">
              <div className="dated-heading">
                <h3 className="font-semibold">{award.title}</h3>
                <span className="entry-date">{award.date}</span>
              </div>
              <p className="mt-1 text-sm muted">{award.detail}</p>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="talks">
        <h2 id="talks" className="year">Talks and Presentations</h2>
        <ul className="activities">
          {talks.map((talk) => (
            <li key={talk.event} className="activity">
              <div className="dated-heading">
                <h3 className="font-semibold">{talk.event}</h3>
                <span className="entry-date">{talk.date}</span>
              </div>
              <p className="mt-2">
                {talk.url ? <a className="text-link" href={talk.url} target="_blank" rel="noopener noreferrer">{talk.title}</a> : talk.title}
              </p>
              <p className="mt-1 text-sm muted">{talk.detail}</p>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="teaching">
        <h2 id="teaching" className="year">Teaching Assistantships</h2>
        <ul className="activities">
          {teaching.map((course) => (
            <li key={course.code} className="activity">
              <div className="dated-heading">
                <h3 className="font-semibold">{course.title}</h3>
                <span className="entry-date">{course.date}</span>
              </div>
              <p className="mt-1 text-sm muted">{course.institution} · {course.code}</p>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
