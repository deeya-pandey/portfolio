import portraitPng from "../../assets/images/portrait.png";
import portraitWebp from "../../assets/images/portrait.webp";
import Button from "../shared/Button";
import SocialLinks from "../shared/SocialLinks";

export default function Hero() {
  return (
    <section className="pt-14 pb-14 md:pt-20 lg:pb-0"
    >
      <div className="container-page grid items-center gap-10 text-center lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-8 lg:text-left xl:gap-10">
        <div className="hero-from-left">
          <p className="text-base font-medium text-primary">Hi, I am Deeya Pandey</p>
          <h1 className="mx-auto mt-3 max-w-[22rem] text-[2.5rem] font-normal leading-[1.08] tracking-[-0.03em] sm:max-w-[30rem] sm:text-[3rem] lg:mx-0 lg:text-[2.25rem] xl:text-[2.5rem]">
            .NET Developer building practical web applications.
          </h1>
        </div>

        {/* Transparent cutout: stands on its own rule when stacked, and on the
            facts row's top rule on wide screens. */}
        <picture className="hero-portrait mx-auto block w-full max-w-[19rem] border-b border-border sm:max-w-[22rem] lg:w-[23rem] lg:max-w-none lg:border-b-0 xl:w-[27rem]">
          <source srcSet={portraitWebp} type="image/webp" />
          <img
            src={portraitPng}
            alt="Portrait of Deeya Pandey"
            width="900"
            height="1196"
            fetchPriority="high"
            className="block h-auto w-full origin-bottom"
          />
        </picture>

        <div className="hero-from-right mx-auto max-w-[34rem] lg:mx-0">
          <p className="text-[1.0625rem] leading-[1.7] text-muted-foreground">
            I&rsquo;m a Junior .NET Developer from Nepal with hands-on experience
            building and maintaining web applications using .NET, React,
            Next.js, and SQL Server.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button href="#projects" variant="primary" className="lg:px-4 xl:px-5">
              View My Work
            </Button>
            <Button href="#contact" variant="outline" className="lg:px-4 xl:px-5">
              Let&rsquo;s Connect
            </Button>
          </div>

          <a
            href="/Deeya_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-block font-medium underline decoration-border-strong decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-primary hover:decoration-primary"
          >
            Resume
          </a>

          <SocialLinks className="mt-8 justify-center border-t border-border pt-6 lg:justify-start" />
        </div>
      </div>
    </section>
  );
}
