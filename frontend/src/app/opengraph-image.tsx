import { ImageResponse } from "next/og";
import { wedding } from "@/data/wedding";
import { formatLongDate } from "@/utils/date";

// Preview image shown when the link is shared on WhatsApp and social apps.
// It is built from the data file, so it updates automatically.

export const alt = wedding.site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const { couple, weddingDate, hero, location, site } = wedding;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 36,
          background: "radial-gradient(ellipse at 50% 40%, #1b5445 0%, #0d332b 50%, #071d18 100%)",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid #c9a45c",
            borderRadius: 24,
            color: "#f8f2e6",
          }}
        >
          <div style={{ fontSize: 26, letterSpacing: 10, textTransform: "uppercase", color: "#ead7a8" }}>{hero.preface}</div>
          <div style={{ fontSize: 110, marginTop: 24, color: "#c9a45c" }}>
            {`${couple.partnerOne.firstName} & ${couple.partnerTwo.firstName}`}
          </div>
          <div style={{ fontSize: 40, marginTop: 24 }}>{formatLongDate(weddingDate, site)}</div>
          <div style={{ fontSize: 26, marginTop: 12, letterSpacing: 6, textTransform: "uppercase", color: "#ead7a8" }}>{location}</div>
        </div>
      </div>
    ),
    size,
  );
}
