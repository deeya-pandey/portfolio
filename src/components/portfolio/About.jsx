import SectionHeading from "../shared/SectionHeading";

const exploring = ["Linux", "Docker", "Azure", "DevOps"];

export default function About() {
  return (
    <section className="section-block">
      <div className="container-page">
        <SectionHeading index="01" eyebrow="ABOUT" title="About Me" />

        <div className="mt-10 md:mt-12">
          <p className="max-w-3xl font-display text-[1.625rem] leading-[1.3] tracking-[-0.015em] text-foreground md:text-[2.125rem]">
            Hi, I&rsquo;m Deeya &mdash; a software developer from Nepal who
            enjoys turning ideas into practical, reliable software.
          </p>

          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_22rem]">
            <div className="max-w-[42rem] space-y-5 text-[1.0625rem] leading-[1.75] text-muted-foreground">
              <p>
                I started my journey in software development with .NET and have
                worked on real-world applications using C#, ASP.NET Core, SQL,
                Next.js, and REST APIs. In my current work, I&rsquo;ve been
                involved in building and improving a Learning Management System,
                where I work on backend development, application features, bug
                fixes, and collaborating with a team to deliver things that
                actually get used.
              </p>

              <p>
                Over time, I became increasingly interested in what happens
                beyond writing code &mdash; how applications are deployed, how
                servers work, how containers are managed, and how development
                teams can automate the journey from code to production.
              </p>

              <p>
                Right now, I&rsquo;m focused on strengthening my foundations in
                cloud and infrastructure while continuing to grow as a software
                engineer. I enjoy learning by building things, breaking them,
                figuring out why they broke, and then making them work better.
              </p>

              <p>
                I&rsquo;m still learning, and that&rsquo;s something I genuinely
                enjoy. When I&rsquo;m not coding, you&rsquo;ll usually find me
                learning something new, experimenting with a project, or
                documenting what I&rsquo;ve learned along the way.
              </p>

              <p className="!mt-8 text-lg font-medium tracking-[-0.01em] text-foreground">
                One step, one project, one problem at a time.
              </p>
            </div>

            <aside className="lg:sticky lg:top-8 lg:self-start">
              <div className="border-t border-border py-6">
                <h3 className="font-sans text-lg font-semibold tracking-[-0.015em]">
                  Currently exploring
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  That curiosity led me toward:
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-medium">
                  {exploring.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border pt-6 lg:border-b lg:pb-6">
                <h3 className="font-sans text-lg font-semibold tracking-[-0.015em]">
                  The goal
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  To become an engineer who understands not just how to build an
                  application, but also how to deploy it, operate it, automate
                  it, and keep it reliable.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
