import { ImageResponse } from "next/og";

export const alt =
  "Syeds Enterprises Security Suite — Security tools built for India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#09090b",
          color: "#fafafa",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          border: "2px solid #27272a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "rgba(16, 185, 129, 0.14)",
              border: "2px solid rgba(16, 185, 129, 0.55)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#34d399"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              fontWeight: 600,
              color: "#34d399",
              letterSpacing: "-0.02em",
            }}
          >
            Syeds Enterprises Security Suite
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#fafafa",
              maxWidth: 960,
            }}
          >
            Security tools built for India.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#a1a1aa",
              maxWidth: 920,
              lineHeight: 1.35,
            }}
          >
            One suite, one planned subscription, products in Indian languages.
            Fraud Checker is live now with 7 checkers in 14 languages.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #27272a",
            paddingTop: 28,
            fontSize: 22,
            color: "#d4d4d8",
          }}
        >
          <div style={{ display: "flex" }}>security.syedsenterprises.org</div>
          <div style={{ display: "flex", color: "#34d399" }}>
            Free emergency help: 1930 · cybercrime.gov.in
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
