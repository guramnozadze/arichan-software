import { ImageResponse } from "next/og";
import { MARK_REST, projectMark } from "@/lib/mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const mark = projectMark(MARK_REST.yaw, MARK_REST.pitch, 100);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b0b0a",
        }}
      >
        <svg width="132" height="132" viewBox="0 0 100 100">
          <path d={mark.hidden} fill="none" stroke="#ecebe6" strokeOpacity={0.4} strokeWidth={1.2} strokeDasharray="2.5 2.5" />
          <path d={mark.visible} fill="none" stroke="#ecebe6" strokeWidth={2.2} strokeLinejoin="round" />
        </svg>
      </div>
    ),
    size,
  );
}
