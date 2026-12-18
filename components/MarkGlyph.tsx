import { MARK_REST, projectMark } from "@/lib/mark";

const GLYPH = projectMark(MARK_REST.yaw, MARK_REST.pitch, 100);

/** Small, still version of the mark for the header. Visible edges only. */
export default function MarkGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden fill="none">
      <path
        d={GLYPH.visible}
        stroke="currentColor"
        strokeWidth={3.2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
