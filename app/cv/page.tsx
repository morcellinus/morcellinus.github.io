import { cv } from "@/lib/profile";

export const metadata = { title: "Curriculum Vitae" };

export default function CVPage() {
  return (
    <article>
      <h1>Curriculum Vitae</h1>
      <p className="description">Updated December 2026</p>
      <p>
        <a href={cv}>View CV (PDF)</a> · <a href={cv} download="CV-JinmoLee.pdf">Download PDF</a>
      </p>
    </article>
  );
}
