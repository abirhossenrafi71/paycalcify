import { ImageResponse } from "next/og";

export const alt =
  "PayCalcify — Free U.S. Work Hours, Overtime & Pay Calculators";
export const size = {
  width: 1200,
  height: 630,
};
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
          background:
            "linear-gradient(135deg, #0B1F3A 0%, #102B4C 55%, #1D4ED8 100%)",
          padding: "64px 72px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top brand badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: "rgba(255,255,255,0.12)",
                border: "2px solid rgba(56,189,248,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "30px",
                fontWeight: 800,
                color: "#38BDF8",
              }}
            >
              $
            </div>
            <div style={{ display: "flex", fontSize: "36px", fontWeight: 800 }}>
              <span>Pay</span>
              <span style={{ color: "#38BDF8" }}>Calcify</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "rgba(6, 182, 212, 0.18)",
              border: "1px solid rgba(56, 189, 248, 0.4)",
              fontSize: "20px",
              fontWeight: 600,
              color: "#BAE6FD",
            }}
          >
            Free U.S. Pay &amp; Time Tools
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              maxWidth: "960px",
            }}
          >
            Your Work. Your Pay. Simplified.
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#CBD5E1",
              lineHeight: 1.35,
              maxWidth: "920px",
            }}
          >
            Hourly to Salary · Salary to Hourly · Overtime · Work Hours · Time
            Card · Weekly &amp; Biweekly Pay
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94A3B8",
          }}
        >
          <span>paycalcify.vercel.app</span>
          <span style={{ color: "#7DD3FC" }}>
            Transparent Gross Pre-Tax Pay Estimates
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
