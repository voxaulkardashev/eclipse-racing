import type { Metadata } from "next";
import { Photo, Ph } from "@/components/Placeholder";
import { PageHead, Roundel, SpreadHead } from "@/components/Print";
import { awards } from "@/lib/site";

export const metadata: Metadata = { title: "Team" };

const team = [
  {
    no: "01",
    name: "Andrej Nikolic",
    role: "Team Lead",
    bio: "As team lead, I manage the general running of the team and keep us on track.",
  },
  {
    no: "02",
    name: "Dannier Sabir",
    role: "Head of Engineering",
    bio: "As head of engineering, I lead the design, CAD and testing of our car.",
  },
  {
    no: "03",
    name: "Liam Lai",
    role: "Marketing Head",
    bio: "As marketing head, I promote the team and grow our audience.",
  },
  {
    no: "04",
    name: "Mike Kostovos",
    role: "Finance Head",
    bio: "As finance head, I manage our budget and track the team's spending.",
  },
  {
    no: "05",
    name: "Nathan Hsu",
    role: "Graphics Head",
    bio: "As graphics head, I lead the team's brand and visual identity.",
  },
  {
    no: "06",
    name: "Sathvik Burle",
    role: "Graphics Designer",
    bio: "As graphics designer, I create the artwork for our portfolios and displays.",
  },
];

const support = ["Teacher", "Industry mentor", "School", "Workshop partner"];

export default function TeamPage() {
  return (
    <>
      <PageHead href="/team/" title="Team">
        <Ph>Eclipse Racing is the leading Boroughmuir High School STEM Racing team. Founded in 2026, we aim as a team to reach the national finals in the professional finals.</Ph>
      </PageHead>

      <section className="container" aria-label="Team members">
        <ol className="entries" data-reveal="rows">
          {team.map((m) => (
            <li className="entry-card" key={m.no}>
              <Roundel no={m.no} size="lg" />
              <Photo caption={`Portrait, ${m.name}`} ratio="4 / 5" />
              <div className="entry-card__body">
                <h2 className="entry-card__name">{m.name}</h2>
                <p className="entry-card__role">{m.role}</p>
                <p className="prose">{m.bio}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="spread container" aria-labelledby="h-awards">
        <SpreadHead id="h-awards" title="Awards" />
        <ul className="awards" data-reveal="rows">
          {awards.map((a) => (
            <li className="award" data-ink="spot" key={`${a.title}-${a.event}`}>
              <h3 className="display award__title">{a.title}</h3>
              <p className="award__event">{a.event}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="spread container" aria-labelledby="h-work">
        <SpreadHead id="h-work" title="How we work" />
        <div className="cols">
          <div className="span-5">
            <p className="lede">
              <Ph>[How the team splits the work, when you meet and how decisions get made.]</Ph>
            </p>
          </div>
          <div className="span-7">
            <Photo caption="The team at work in the workshop" ratio="16 / 10" />
          </div>
        </div>
      </section>

      <section className="spread container" aria-labelledby="h-support">
        <SpreadHead id="h-support" title="Pit crew" />
        <table className="ledger">
          <tbody data-reveal="rows">
            {support.map((s) => (
              <tr key={s}>
                <th scope="row">{s}</th>
                <td>
                  <Ph>[Name]</Ph>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
