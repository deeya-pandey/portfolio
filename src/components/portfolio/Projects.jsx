import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import SectionHeading from "../shared/SectionHeading";
import { uncoverPileItem, usePile } from "../shared/usePile";
import jamyoImage from "../../assets/images/projects/jamyo.webp";
import fixitupDashboardImage from "../../assets/images/projects/ondemand1.png";
import fixitupSignInImage from "../../assets/images/projects/ondemand2.jpeg";
import e2eimage from "../../assets/images/projects/e2e.webp";
import ecommerceImage from "../../assets/images/projects/ecommerce.png";

// To show a screenshot for a project, drop the image in
// src/assets/images/projects/, import it above and set `image`.
// Set `isIllustration` when the image is a drawing, not a real screenshot.
// For mobile apps, list phone screenshots under `screens` instead.
const projects = [
  {
    title: "Enrollment To Exit (E2E) — Learning Management System",
    description:
      "A professional LMS built for educational institutions. Contributed to selected features, backend development, bug fixes, and improvements as part of the development team.",
    technologies: [".NET", "Next.js", "SQL Server"],
    type: "Professional Work",
    url: "e2edemo.solveetech.com",
    image: e2eimage,
    imageAlt:
      "Illustration of the E2E dashboard: a student’s journey from enrollment to exit, with student and staff totals",
    isIllustration: true,
  },
  {
  title: "E-commerce Platform",
  description:
    "A full-featured e-commerce platform built for online shopping and business operations. Contributed to backend development, application features, bug fixes, and payment gateway integrations",
  technologies: [".NET", "Next.js", "SQL Server"],
  type: "Professional Work",
  url: "kafuche.solveetech.com",
  image: ecommerceImage,
  imageAlt:
    "Illustration of an e-commerce platform featuring product listings, shopping cart, order management, and payment functionality",
  isIllustration: true,
},
  {
    title: "Interactive Grand Opening Landing Page",
    description:
      "Designed and developed a high-energy, mobile-first landing page for a soft-serve ice cream brand’s grand opening campaign in Manigram, Nepal. The experience features an interactive prize wheel, playable 10-second timer challenge, live countdown, animated prize showcase, FAQ accordion, location section, and celebratory confetti effects.",
    technologies: ["React", "CSS"],
    type: "Professional Work",
    image: jamyoImage,
    imageAlt: "Jamyo grand opening landing page with the 10-second timer challenge hero and countdown",
    url: "jamyo.com.np",
    github: "https://github.com/deeya-pandey/interactive-landing-page",
  },
    {
    title: "Fixitup — On-Demand Service Platform",
    description:
      "A final-year group project: a mobile platform that connects customers in Nepal with nearby verified service providers — electricians, plumbers, cleaners and more. Customers post instant or scheduled requests, providers respond with price offers, and both sides negotiate before confirming a booking.",
    contributions: [
      "User registration, email verification and login flow",
      "Forgot and reset password",
      "User profile update API, including old profile image cleanup",
      "Khalti payment integration",
      "Admin panel service request and category management",
    ],
    technologies: ["Express.js", "Prisma", "PostgreSQL", "React Native", "Next.js"],
    type: "Academic Work",
    screens: [
      {
        src: fixitupDashboardImage,
        alt: "Fixitup provider dashboard showing earnings, performance rating and service area",
      },
      {
        src: fixitupSignInImage,
        alt: "Fixitup sign-in screen with email, password and Google sign-in",
      },
    ],
    github: "https://github.com/Shivean/On-Demand-Service-Platform",
  },
];

const filters = ["All", "Professional Work", "Academic Work"];

function imageLabel(project) {
  if (project.isIllustration) return "illustration";
  return project.screens ? "screenshots" : "full screenshot";
}

/** Clickable screenshot, or a pair of phone screens for mobile apps. */
function ProjectPreview({ project, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`Open ${imageLabel(project)} of ${project.title}`}
      className="project-media block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-md border border-border bg-secondary transition-colors duration-200 hover:border-border-strong"
    >
      {project.screens ? (
        <span className="project-shot flex h-full items-start justify-center gap-5 pt-8 sm:gap-8">
          {project.screens.map((screen) => (
            <img
              key={screen.src}
              src={screen.src}
              alt={screen.alt}
              loading="lazy"
              className="project-phone w-[32%] rounded-lg border border-border"
            />
          ))}
        </span>
      ) : (
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="project-shot h-full w-full object-cover object-top"
        />
      )}
    </button>
  );
}

function ProjectHeading({ project }) {
  return (
    <div>
      <p className="text-[0.9375rem] text-primary">{project.type}</p>
      <h3 className="mt-2 text-[1.75rem] font-normal leading-[1.15] tracking-[-0.02em] md:text-[2.125rem]">
        {project.title}
      </h3>
    </div>
  );
}

function ProjectDetails({ project, onOpen }) {
  const linkStyle =
    "cursor-pointer underline decoration-border-strong decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-primary hover:decoration-primary";

  return (
    <div>
      <p className="leading-[1.7] text-muted-foreground">{project.description}</p>

      {project.contributions ? (
        <div className="mt-5">
          <h4 className="font-sans text-[0.9375rem] font-medium tracking-normal">
            My contributions
          </h4>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-relaxed text-muted-foreground marker:text-primary">
            {project.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <dl className="mt-6 grid grid-cols-[5rem_minmax(0,1fr)] gap-y-1.5 text-[0.9375rem]">
        <dt className="text-muted-foreground">Built with</dt>
        <dd>{project.technologies.join(", ")}</dd>
        {project.url ? (
          <>
            <dt className="text-muted-foreground">Site</dt>
            <dd className="break-words">{project.url}</dd>
          </>
        ) : null}
      </dl>

      <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-[0.9375rem] font-medium">
        <button type="button" onClick={() => onOpen(project)} className={linkStyle}>
          {project.isIllustration
            ? "View illustration"
            : project.screens
              ? "View screens"
              : "View full page"}
        </button>
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className={linkStyle}
          >
            Source code
          </a>
        ) : null}
      </div>
    </div>
  );
}

function Lightbox({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (project && dialog && !dialog.open) dialog.showModal();
  }, [project]);

  if (!project) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop lands on the <dialog> itself.
        if (event.target === event.currentTarget) dialogRef.current.close();
      }}
      aria-label={`${project.title} ${imageLabel(project)}`}
      className="fade-in m-auto max-h-[92vh] w-[min(64rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
    >
      <div className="pop-in flex max-h-[92vh] flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3">
          <div className="min-w-0">
            <p className="eyebrow text-[11px]">{project.type}</p>
            <p className="mt-0.5 truncate font-semibold tracking-[-0.01em]">
              {project.title}
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current.close()}
            aria-label="Close preview"
            autoFocus
            className="icon-button shrink-0"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="h-5 w-5"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto">
          {project.screens ? (
            <div className="flex flex-wrap justify-center gap-6 bg-secondary/50 p-6">
              {project.screens.map((screen) => (
                <img
                  key={screen.src}
                  src={screen.src}
                  alt={screen.alt}
                  className="max-h-[72vh] w-auto max-w-full rounded-2xl border border-border shadow-lg"
                />
              ))}
            </div>
          ) : (
            <img src={project.image} alt={project.imageAlt} className="w-full" />
          )}
        </div>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [openProject, setOpenProject] = useState(null);
  const pileRef = usePile(activeFilter);

  const changeFilter = (filter) => {
    if (filter === activeFilter) return;
    const apply = () => setActiveFilter(filter);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!document.startViewTransition || reducedMotion) {
      apply();
      return;
    }
    // Matching view-transition-names let kept projects glide to their new spot.
    document.startViewTransition(() => flushSync(apply));
  };

  const visibleProjects = projects.filter(
    (project) => activeFilter === "All" || project.type === activeFilter,
  );

  return (
    <section className="section-block">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading index="04" eyebrow="PROJECTS" title="Selected Work" />

          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap gap-x-6 gap-y-1"
          >
            {filters.map((filter) => {
              const count =
                filter === "All"
                  ? projects.length
                  : projects.filter((project) => project.type === filter).length;
              const isActive = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => changeFilter(filter)}
                  className={`relative cursor-pointer py-2 text-[0.9375rem] font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {filter.replace(" Work", "")}
                  <span className="ml-1.5 text-sm font-normal text-muted-foreground">
                    {count}
                  </span>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                      style={{ viewTransitionName: "filter-underline" }}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={pileRef} onFocus={uncoverPileItem} className="pile mt-10 md:mt-12">
          {visibleProjects.map((project, index) => (
            <article
              key={project.title}
              className="pile-item"
              style={{
                "--pile-index": index,
                viewTransitionName: `project-${projects.indexOf(project)}`,
              }}
            >
              <div className="pile-panel">
                <div className="grid w-full gap-x-10 gap-y-6 p-5 sm:p-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center">
                  <ProjectPreview project={project} onOpen={setOpenProject} />
                  <div>
                    <ProjectHeading project={project} />
                    <div className="mt-4">
                      <ProjectDetails project={project} onOpen={setOpenProject} />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Lightbox project={openProject} onClose={() => setOpenProject(null)} />
    </section>
  );
}
