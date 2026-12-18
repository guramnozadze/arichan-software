"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Project } from "@/content/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const CYCLE_MS = 6000;

type FrameState = "in" | "out" | "idle";

export default function WorkIndex({ projects }: { projects: readonly Project[] }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  // The index cycles on its own until the visitor takes over.
  const [autoplay, setAutoplay] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(true);
  const reducedMotion = useReducedMotion();
  const cycling = autoplay && !reducedMotion;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const show = (i: number) => {
    if (i === active) return;
    setPrevious(active);
    setActive(i);
  };

  const select = (i: number) => {
    setAutoplay(false);
    show(i);
  };

  const current = projects[active];
  const frameState = (i: number): FrameState =>
    i === active ? "in" : i === previous ? "out" : "idle";

  return (
    <section
      ref={root}
      id="work"
      aria-labelledby="work-title"
      className="work"
      data-autoplay={cycling}
      data-paused={hovering || !inView}
      style={{ "--accent": current.accent, "--cycle": `${CYCLE_MS}ms` } as CSSProperties}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
    >
      <div className="rise flex items-baseline justify-between border-t border-fg pt-4 pb-2" style={{ "--i": 3 } as CSSProperties}>
        <h2 id="work-title" className="serif-accent text-xl sm:text-2xl">
          Selected work
        </h2>
        <p className="text-sm text-mute tabular-nums">
          <span className="sr-only">Projects: </span>
          {String(projects.length).padStart(2, "0")}
        </p>
      </div>

      <div className="grid gap-x-12 lg:grid-cols-[5fr_7fr]">
        <ol className="rise lg:border-r lg:border-line" style={{ "--i": 4 } as CSSProperties}>
          {projects.map((project, i) => (
            <li key={project.slug}>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="work-item group relative block border-b border-line py-6 sm:py-7 lg:py-6 lg:pr-8"
                data-active={i === active}
                onPointerEnter={() => select(i)}
                onFocus={() => select(i)}
              >
                <span className="mb-5 block lg:hidden">
                  <Frame project={project} sizes="100vw" />
                </span>

                <span className="grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-2">
                  <span
                    className="text-sm tabular-nums text-mute transition-colors duration-500 group-data-[active=true]:text-(--accent)"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="work-name text-[clamp(1.875rem,3.1vw,2.875rem)] leading-none font-semibold tracking-[-0.035em] text-fg lg:text-mute lg:group-data-[active=true]:text-fg">
                    {project.name}
                  </span>
                  <span className="hidden text-right text-sm text-mute sm:block">
                    {project.category}
                  </span>
                  <span className="work-detail col-start-2 col-end-4 grid">
                    <span className="overflow-hidden">
                      <span className="block max-w-md pt-3 text-[0.9375rem] leading-relaxed text-mute">
                        <span className="sm:hidden">{project.category}. </span>
                        {project.summary}
                        <span className="mt-2 block text-fg lg:hidden">
                          {project.domain} <span aria-hidden>↗</span>
                        </span>
                      </span>
                    </span>
                  </span>
                </span>

                <span
                  aria-hidden
                  className="work-progress absolute right-0 -bottom-px left-0 hidden h-px bg-(--accent) lg:block"
                  onAnimationEnd={() => show((active + 1) % projects.length)}
                />
              </a>
            </li>
          ))}
        </ol>

        <div className="rise relative hidden pt-7 lg:block" style={{ "--i": 5 } as CSSProperties}>
          <div aria-hidden className="glow pointer-events-none absolute -inset-x-16 -top-10 bottom-10 -z-10 blur-2xl" />
          <div className="relative">
            <CropMarks />
            <a
              href={current.url}
              target="_blank"
              rel="noreferrer"
              tabIndex={-1}
              aria-hidden
              className="relative block aspect-[16/10] overflow-hidden rounded-[3px] bg-surface"
            >
              {projects.map((project, i) => (
                <span
                  key={project.slug}
                  className="frame absolute inset-0"
                  data-state={frameState(i)}
                >
                  <Frame project={project} sizes="(min-width: 1024px) 58vw, 100vw" fill eager={i === 0} />
                </span>
              ))}
            </a>
          </div>

          <div className="flex items-end justify-between gap-8 pt-5">
            {current.metric ? (
              <p className="flex items-baseline gap-4">
                <span className="wide text-4xl font-semibold tracking-[-0.03em] tabular-nums">
                  {current.metric.value}
                </span>
                <span className="max-w-[15rem] text-sm leading-snug text-mute">
                  {current.metric.label}
                </span>
              </p>
            ) : (
              <p className="max-w-sm text-sm leading-snug text-mute">{current.summary}</p>
            )}
            <p className="flex shrink-0 items-center gap-2 text-sm">
              <span aria-hidden className="size-1.5 rounded-full bg-(--accent)" />
              <span className="text-mute">Live at</span>
              <span>{current.domain}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Printer's crop marks: hairlines that frame the preview like a proof sheet. */
function CropMarks() {
  const corners = [
    "top-0 left-0",
    "top-0 right-0 rotate-90",
    "right-0 bottom-0 rotate-180",
    "bottom-0 left-0 -rotate-90",
  ];
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      {corners.map((c) => (
        <span key={c} className={`absolute size-0 ${c}`}>
          <span className="absolute top-0 right-[6px] h-px w-3 bg-faint" />
          <span className="absolute bottom-[6px] left-0 h-3 w-px bg-faint" />
        </span>
      ))}
    </span>
  );
}

function Frame({
  project,
  sizes,
  fill = false,
  eager = false,
}: {
  project: Project;
  sizes: string;
  fill?: boolean;
  eager?: boolean;
}) {
  if (!project.image) {
    return (
      <span
        className={`${fill ? "absolute inset-0" : "aspect-[16/10]"} flex flex-col items-center justify-center gap-3 overflow-hidden rounded-md bg-surface ring-1 ring-line`}
        style={{
          backgroundImage: `radial-gradient(60% 70% at 70% 20%, ${project.accent}26, transparent 70%)`,
        }}
      >
        <span className="wider text-[clamp(2rem,5vw,4rem)] font-semibold tracking-[-0.04em]">
          {project.name}
        </span>
        <span className="text-sm text-mute">{project.domain}</span>
      </span>
    );
  }

  const alt = `${project.name}, ${project.category.toLowerCase()}`;

  return fill ? (
    <Image
      src={project.image.src}
      alt={alt}
      fill
      sizes={sizes}
      className="object-cover"
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
    />
  ) : (
    <Image
      src={project.image.src}
      alt={alt}
      width={project.image.width}
      height={project.image.height}
      sizes={sizes}
      className="aspect-[16/10] w-full rounded-md object-cover ring-1 ring-line"
    />
  );
}
