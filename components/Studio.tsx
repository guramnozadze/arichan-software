import { CAPABILITIES, MAILTO, SECTORS, SITE } from "@/content/site";
import CopyEmail from "./CopyEmail";

const quietLink =
  "text-mute underline decoration-line underline-offset-4 transition-colors hover:text-fg hover:decoration-fg";

export default function Studio() {
  return (
    <>
      <section id="studio" aria-labelledby="studio-title" className="mt-20 border-t border-fg pt-4 sm:mt-28">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-12">
          <h2 id="studio-title" className="serif-accent text-xl sm:text-2xl lg:col-span-3">
            Studio
          </h2>

          <div className="lg:col-span-9">
            <p className="wide max-w-4xl text-[clamp(1.625rem,3vw,2.75rem)] leading-[1.12] font-medium tracking-[-0.03em] text-balance">
              A one-person studio. The person who designs your product{" "}
              <span className="serif-accent text-mute">is the person who builds it.</span>
            </p>

            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-14 lg:grid-cols-3 lg:gap-x-12">
              <List title="Capabilities" items={CAPABILITIES} />
              <List title="Also built for" items={SECTORS} />
              <div className="col-span-2 lg:col-span-1">
                <h3 className="text-sm text-mute">Contact</h3>
                <ul className="mt-4 space-y-2 text-[0.9375rem]">
                  <li>
                    <a href={MAILTO} className="transition-colors hover:text-mute">
                      {SITE.email}
                    </a>
                  </li>
                  <li>
                    <CopyEmail email={SITE.email} className={quietLink} />
                  </li>
                  <li>
                    <a href={SITE.linkedin} target="_blank" rel="noreferrer" className={quietLink}>
                      LinkedIn <span aria-hidden>↗</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" aria-label="Start a project" className="mt-20 sm:mt-28">
        <a
          href={MAILTO}
          className="start group flex items-end justify-between gap-6 border-y border-line py-8 sm:py-10"
        >
          <span className="start-text text-[clamp(2.75rem,8.4vw,8rem)] leading-[0.9] font-semibold tracking-[-0.05em]">
            Start a project
          </span>
          <span
            aria-hidden
            className="mb-[0.6vw] text-[clamp(2rem,5vw,4.5rem)] leading-none font-light text-mute transition-[color,transform] duration-500 ease-out-soft group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-fg"
          >
            ↗
          </span>
        </a>
      </section>
    </>
  );
}

function List({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <h3 className="text-sm text-mute">{title}</h3>
      <ul className="mt-4 space-y-2 text-[0.9375rem]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
