import type { CSSProperties } from "react";
import LineMark from "@/components/LineMark";
import SiteHeader from "@/components/SiteHeader";
import Studio from "@/components/Studio";
import WorkIndex from "@/components/WorkIndex";
import { PROJECTS, SITE } from "@/content/site";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="mx-auto w-full max-w-[90rem] overflow-x-clip px-5 sm:px-8 lg:px-10">
        <section aria-labelledby="intro-title" className="grid items-end gap-10 pt-9 pb-8 sm:pt-11 lg:grid-cols-[1fr_auto] lg:pb-9 [@media(max-height:820px)]:pt-7 [@media(max-height:820px)]:pb-7">
          <div>
            <p className="rise text-sm text-mute sm:text-[0.9375rem]" style={{ "--i": 0 } as CSSProperties}>
              {SITE.person}
              <span aria-hidden className="mx-2.5 text-faint">/</span>
              Independent software studio
            </p>
            <h1
              id="intro-title"
              className="rise wide mt-5 max-w-[22ch] text-[clamp(2.125rem,4.2vw,3.75rem)] leading-[1.02] [@media(min-width:1024px)_and_(max-height:820px)]:text-[clamp(2.125rem,3.6vw,3.25rem)] font-semibold tracking-[-0.04em] text-balance"
              style={{ "--i": 1 } as CSSProperties}
            >
              Digital products with the finish of a studio{" "}
              <span className="serif-accent tracking-[-0.02em] text-mute lg:block">
                and the rigour of an engineer.
              </span>
            </h1>
          </div>

          <figure className="rise hidden w-44 lg:block" style={{ "--i": 2 } as CSSProperties}>
            <LineMark className="size-44 text-fg" />
            <figcaption className="mt-1 text-center text-xs text-mute">The Arichan mark</figcaption>
          </figure>
        </section>

        <WorkIndex projects={PROJECTS} />
        <Studio />
      </main>

      <footer className="mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-3 py-8 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.studio}
            <span aria-hidden className="mx-2.5 text-faint">/</span>
            {SITE.person}
          </p>
          <a href="#top" className="w-fit transition-colors hover:text-fg">
            Back to top <span aria-hidden>↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}
