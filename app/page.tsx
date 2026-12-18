import Image from "next/image";
import Link from "next/link";
import { ContactLinks } from "@/components/ContactLinks";
import { Legend, PaperList } from "@/components/Publications";
import { selectedPapers } from "@/lib/profile";

export default function HomePage() {
  return (
    <article>
      <div className="intro">
        <header>
          <h1><b>Jinmo</b> Lee</h1>
          <p className="affiliations">
            <span>Founding Research Scientist at <a href="https://github.com/nums-ai">NUMS AI</a></span>{" "}
            <span>Ph.D. Student at <a href="https://en.snu.ac.kr/">Seoul National University</a></span>
          </p>
        </header>
        <Image className="portrait" src="/profile.jpg" alt="Jinmo Lee" width={200} height={257} priority />
        <div className="bio">
          <p>
            I study <strong>tabular foundation models</strong> and <strong>heterogeneous graphs</strong>.
            Our method <a href="#p2">MolRIFT</a> compares molecules to predict the properties of compounds
            whose structures differ from those in the training data.
          </p>
          <p>
            At <a href="https://github.com/nums-ai">NUMS AI</a>, I work on the core model behind{" "}
            <a href="https://github.com/nums-ai/causilo">Causilo</a>. I’m pursuing a Ph.D. in Computer Science
            and Engineering at <a href="https://en.snu.ac.kr/">Seoul National University</a>, advised by{" "}
            <a href="https://jaeminyoo.github.io/">Prof. Jaemin Yoo</a>. I earned my B.S. in Statistics and
            M.S. in Applied Artificial Intelligence at Sungkyunkwan University.{" "}
            <Link href="/about/">More about me</Link>
          </p>
        </div>
      </div>
      <section aria-labelledby="selected">
        <h2 id="selected"><Link href="/publications/">Selected Publications</Link></h2>
        <Legend />
        <PaperList papers={selectedPapers} />
        <div className="all-papers">
          <Link href="/publications/">All publications <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </section>
      <ContactLinks />
    </article>
  );
}
