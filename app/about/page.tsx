import Image from "next/image";
import Link from "next/link";
import { alphaXiv, cv } from "@/lib/profile";

export const metadata = { title: "Background" };

export default function AboutPage() {
  return (
    <section className="intro" aria-labelledby="about">
      <header><h1 id="about">Background</h1></header>
      <Image className="portrait" src="/profile.jpg" alt="Jinmo Lee" width={200} height={257} priority />
      <div className="bio">
        <p>
          I’m <b>Jinmo Lee</b>, a <b>Founding Research Scientist at NUMS AI</b>, where I have
          been building Causilo, a frontier tabular foundation model, since August 2026. I’m also a PhD
          student in Computer Science and Engineering at <b>Seoul National University</b> (since
          March 2026), advised by <b>Prof. Jaemin Yoo</b>.
        </p>
        <p>
          I study how models learn from relationships in tables and heterogeneous graphs. My work
          includes <Link href="/publications/#p2">predicting molecular properties</Link> by comparing
          pairs of molecules and <Link href="/publications/#c1">identifying which relations</Link> help
          a graph neural network predict node labels.
        </p>
        <p>
          Before joining SNU, I pursued doctoral studies at KAIST from September 2025 to
          February 2026, also advised by Prof. Jaemin Yoo. I earned my M.S. in Applied Artificial
          Intelligence (2024, GPA 4.28/4.50) under Prof. Eunil Park and my B.S. in Statistics
          (2023, GPA 4.39/4.50, <i>summa cum laude</i>) at Sungkyunkwan University.
        </p>
        <p>
          Previously, I worked as a data scientist at NH Investment & Securities (August 2023
          to August 2025) and KB Kookmin Card (October 2022 to July 2023), applying data analysis
          and machine learning to decision making.
        </p>
        <p>
          <Link href="/achievements/">Awards, talks and teaching</Link> · <a href={alphaXiv}>alphaXiv</a> · <a href={cv}>CV</a>
        </p>
        <p><a href="mailto:jinmo.lee@nums.world">jinmo.lee@nums.world</a> · <a href="mailto:jinmo.lee@snu.ac.kr">jinmo.lee@snu.ac.kr</a></p>
      </div>
    </section>
  );
}
