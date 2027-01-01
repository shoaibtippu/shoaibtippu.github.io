import { ImageResponse } from "next/og";
import { profile } from "@/lib/cv";

export const dynamic = "force-static";

/** The picture shown with a shared link. A real .png name, so plain file hosts send it as an image. */
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1f3b30", color: "#f2ede1", padding: "70px 80px", borderLeft: "44px solid #16291f" }}>
        <div style={{ display: "flex", fontSize: 112, lineHeight: 1, letterSpacing: "-0.03em", maxWidth: 900 }}>{profile.name}</div>
        <div style={{ display: "flex", height: 2, width: "100%", background: "#f2ede1" }} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34 }}>
          <span>The Engineering Journey</span>
          <span>{profile.headline}</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
