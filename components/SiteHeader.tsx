import { MAILTO, SITE } from "@/content/site";
import MarkGlyph from "./MarkGlyph";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#studio", label: "Studio" },
  { href: "#contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-[90rem] grid-cols-[1fr_auto] items-center px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr] lg:px-10">
        <a href="#top" className="flex w-fit items-center gap-3 text-[0.9375rem] font-medium tracking-[-0.01em]">
          <MarkGlyph className="size-7" />
          {SITE.studio}
        </a>

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex gap-9 text-sm text-mute">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={MAILTO}
          className="justify-self-end rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-[background-color,transform] duration-300 hover:-translate-y-px hover:bg-white sm:px-5"
        >
          Start a project
        </a>
      </div>
    </header>
  );
}
