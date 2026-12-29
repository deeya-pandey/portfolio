import SectionHeading from "../shared/SectionHeading";

const roles = [
  {
    title: "Junior .NET Developer",
    company: "Solveetech Solutions",
    location: "Kathmandu, Nepal",
    current: true,
    summary:
      "Working on a college management system using .NET, C#, SQL Server and modern frontend technologies.",
    highlights: [
      "Develop and maintain backend functionality using .NET.",
      "Work with SQL Server and database operations.",
      "Fix bugs and implement application improvements.",
      "Collaborate with the development team using Git and Azure DevOps.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="section-block">
      <div className="container-page">
        <SectionHeading index="03" eyebrow="EXPERIENCE" title="Experience" />

        <ol className="mt-10 border-t border-border md:mt-12">
          {roles.map((role) => (
            <li
              key={`${role.title}-${role.company}`}
              className="grid gap-x-12 gap-y-6 border-b border-border py-8 md:grid-cols-[14rem_minmax(0,1fr)] md:py-10"
            >
              <div className="text-[0.9375rem] leading-relaxed">
                <p className="font-medium">{role.company}</p>
                <p className="text-muted-foreground">{role.location}</p>
                {role.current ? (
                  <p className="mt-2 text-primary">Current role</p>
                ) : null}
              </div>

              <div className="max-w-[44rem]">
                <h3 className="text-[1.75rem] font-normal leading-[1.15] tracking-[-0.02em] md:text-[2.125rem]">
                  {role.title}
                </h3>
                <p className="mt-4 text-[1.0625rem] leading-[1.7]">
                  {role.summary}
                </p>
                <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                  {role.highlights.map((highlight) => (
                    <li key={highlight} className="pl-1">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
