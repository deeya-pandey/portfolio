import portraitPng from "../../assets/images/portrait.png";
import portraitWebp from "../../assets/images/portrait.webp";
import SectionHeading from "../shared/SectionHeading";
import Button from "../shared/Button";
import SocialLinks from "../shared/SocialLinks";

export default function Contact() {
  return (
    <section className="contact section-block">
      <div className="container-page flex flex-1 flex-col">
        <SectionHeading index="05" eyebrow="CONTACT" title="Let’s Connect" />

        <div className="mt-8 md:mt-10">
          <p className="text-muted-foreground">Email me at</p>
          <a
            href="mailto:deeyapandey123@gmail.com"
            className="contact-email mt-1 inline-block whitespace-nowrap font-display font-normal leading-[1.2] tracking-[-0.03em] transition-colors duration-200 hover:text-primary"
          >
            deeyapandey123@gmail.com
          </a>
        </div>

        <div className="mt-10 grid flex-1 gap-x-16 gap-y-12 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="md:pb-16">
            <p className="text-primary">Open to opportunities</p>
            <p className="mt-2 max-w-xl text-lg leading-[1.7] text-muted-foreground">
              I&rsquo;m open to discussing development opportunities,
              interesting projects and opportunities to grow as a software
              engineer.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="mailto:deeyapandey123@gmail.com" variant="primary">
                Say Hello
              </Button>

              <Button
                href="/Deeya_Resume.pdf"
                download
                variant="ghost"
                className="group"
              >
                Download Resume
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                >
                  <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
                  <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                </svg>
              </Button>
            </div>

            <SocialLinks className="mt-10 border-t border-border-strong pt-6" />
          </div>

          {/* Stands on the footer's top rule, as it does on the hero's. */}
          <picture className="contact-portrait mx-auto block w-[17rem] self-end lg:w-[21rem]">
            <source srcSet={portraitWebp} type="image/webp" />
            <img
              src={portraitPng}
              alt="Deeya Pandey"
              width="900"
              height="1196"
              loading="lazy"
              className="block h-auto w-full"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}
