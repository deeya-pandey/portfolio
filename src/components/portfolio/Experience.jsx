
import SectionHeading from "../shared/SectionHeading";

const roles = [
  {
    title: ".NET Developer",
    company: "Solveetech Solutions",
    location: "Kathmandu, Nepal",
    period: "Feb 2026 — Present",
    current: true,
    summary:
      "Building and maintaining web applications across education and e-commerce domains using .NET, C#, SQL Server and modern frontend technologies.",

    projects: [
      {
        name: "College Management System",
        description:
          "Contributing to the development and maintenance of a college management system.",
        highlights: [
          "Develop and maintain backend functionality using ASP.NET Core and C#.",
          "Work with SQL Server, database operations and API development.",
          "Troubleshoot bugs and implement application improvements.",
        ],
      },
      {
        name: "E-commerce Platform",
        description:
          "Working on an e-commerce platform with a focus on backend functionality and payment integrations.",
        highlights: [
          "Develop and maintain backend APIs and e-commerce business logic.",
          "Work on payment gateway integrations, including eSewa and Khalti.",
          "Implement and improve application features and workflows.",
        ],
      },
    ],

    additional: [
      "Collaborate with developers using Git and Azure DevOps.",
      "Work across backend and frontend technologies, including .NET and Next.js.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="section-block">
      <div className="container-page">
        <SectionHeading
          index="03"
          eyebrow="EXPERIENCE"
          title="Experience"
        />

        <ol className="mt-10 border-t border-border md:mt-12">
          {roles.map((role) => (
            <li
              key={`${role.title}-${role.company}`}
              className="grid gap-x-12 gap-y-6 border-b border-border py-8 md:grid-cols-[14rem_minmax(0,1fr)] md:py-10"
            >
              {/* Company information */}
              <div className="text-[0.9375rem] leading-relaxed">
                <p className="font-medium">{role.company}</p>
                <p className="text-muted-foreground">
                  {role.location}
                </p>
                <p className="mt-2 text-muted-foreground">
                  {role.period}
                </p>

                {role.current && (
                  <p className="mt-2 text-primary">
                    Current role
                  </p>
                )}
              </div>

              {/* Role details */}
              <div className="max-w-[44rem]">
                <h3 className="text-[1.75rem] font-normal leading-[1.15] tracking-[-0.02em] md:text-[2.125rem]">
                  {role.title}
                </h3>

                <p className="mt-4 text-[1.0625rem] leading-[1.7]">
                  {role.summary}
                </p>

                {/* Project contributions */}
                <div className="mt-8 space-y-8">
                  {role.projects.map((project, index) => (
                    <div key={project.name}>
                      <p className="text-xs tracking-[0.12em] text-primary">
                        0{index + 1} / PROJECT
                      </p>

                      <h4 className="mt-2 text-lg font-medium">
                        {project.name}
                      </h4>

                      <p className="mt-2 leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>

                      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className="pl-1">
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Collaboration */}
                <div className="mt-8 border-t border-border pt-5">
                  <p className="text-xs tracking-[0.12em] text-muted-foreground">
                    COLLABORATION & WORKFLOW
                  </p>

                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                    {role.additional.map((item) => (
                      <li key={item} className="pl-1">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
