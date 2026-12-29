import SectionHeading from "../shared/SectionHeading";
import dotnetIcon from "../../assets/icons/dotnet.svg";
import csharpIcon from "../../assets/icons/csharp.svg";
import aspnetIcon from "../../assets/icons/aspnet.svg";
import reactIcon from "../../assets/icons/react.svg";
import nextjsIcon from "../../assets/icons/nextjs.svg";
import javascriptIcon from "../../assets/icons/javascript.svg";
import typescriptIcon from "../../assets/icons/typescript.svg";
import htmlIcon from "../../assets/icons/html.svg";
import cssIcon from "../../assets/icons/css.svg";
import sqlserverIcon from "../../assets/icons/sqlserver.svg";
import postgresqlIcon from "../../assets/icons/postgresql.svg";
import gitIcon from "../../assets/icons/git.svg";
import azuredevopsIcon from "../../assets/icons/azuredevops.svg";
import linuxIcon from "../../assets/icons/linux.svg";
import dockerIcon from "../../assets/icons/docker.svg";

// `mono` marks black logos, which are inverted to stay visible on the dark page.
const skillGroups = [
  {
    category: "Backend",
    skills: [
      { name: ".NET", icon: dotnetIcon },
      { name: "C#", icon: csharpIcon },
      { name: "ASP.NET Core", icon: aspnetIcon },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React", icon: reactIcon },
      { name: "Next.js", icon: nextjsIcon, mono: true },
      { name: "JavaScript", icon: javascriptIcon },
      { name: "TypeScript", icon: typescriptIcon },
      { name: "HTML", icon: htmlIcon },
      { name: "CSS", icon: cssIcon },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "SQL Server", icon: sqlserverIcon },
      { name: "PostgreSQL", icon: postgresqlIcon },
    ],
  },
  {
    category: "Tools & Infrastructure",
    skills: [
      { name: "Git", icon: gitIcon },
      { name: "Azure DevOps", icon: azuredevopsIcon },
      { name: "Linux", icon: linuxIcon, mono: true },
      { name: "Docker", icon: dockerIcon },
    ],
  },
];

export default function Skills() {
  return (
    <section className="section-block">
      <div className="container-page">
        <SectionHeading
          index="02"
          eyebrow="SKILLS"
          title="Technologies I Work With"
        />

        <dl className="skills mt-10 border-t border-border md:mt-12">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="grid gap-x-12 gap-y-3 border-b border-border py-5 md:grid-cols-[12rem_minmax(0,1fr)] md:items-center"
            >
              <dt className="text-[0.9375rem] text-muted-foreground">
                {group.category}
              </dt>
              <dd>
                {/* Padding, not gaps, so hover never drops out between items. */}
                <ul className="-mx-3 flex flex-wrap text-lg font-medium tracking-[-0.015em] md:text-xl">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="skill flex items-center gap-2.5 px-3 py-2"
                    >
                      <img
                        src={skill.icon}
                        alt=""
                        width="28"
                        height="28"
                        className={`skill-icon h-7 w-7 ${skill.mono ? "skill-icon-mono" : ""}`}
                      />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
