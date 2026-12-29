import SectionHeading from "../shared/SectionHeading";

export default function About() {
  return (
    <section className="section-block">
      <div className="container-page">
        <SectionHeading index="01" eyebrow="ABOUT" title="About Me" />

        <p className="mt-10 max-w-3xl font-display text-[1.625rem] leading-[1.3] tracking-[-0.015em] md:mt-12 md:text-[2.125rem]">
          I like turning ideas into software people actually use.
        </p>

        <div className="mt-8 grid gap-6 border-t border-border pt-8 text-[1.0625rem] leading-[1.7] text-muted-foreground md:grid-cols-2 md:gap-12">
          <p>
            At work, I help build a Learning Management System with .NET, C#,
            SQL Server and Next.js. I add features, write backend code and fix
            bugs with my team.
          </p>
          <p>
            I&rsquo;m also learning Linux, Docker and Azure, so I can deploy and
            run what I build. I learn best by building things, breaking them and
            working out why.
          </p>
        </div>
      </div>
    </section>
  );
}
