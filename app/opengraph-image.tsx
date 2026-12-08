/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt =
  "Plant4future.social — Lahore Urban Reforestation & Tree Sponsorship";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public", "images", "logo.jpg")
  );
  const logoSrc = `data:image/jpeg;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top emerald accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "10px",
            backgroundColor: "#15803D",
          }}
        />

        {/* Header Row: Logo + Location Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <img
              src={logoSrc}
              alt="Plant4future.social"
              width={68}
              height={68}
              style={{
                borderRadius: "9999px",
                border: "2px solid #E2E8F0",
                objectFit: "cover",
              }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "28px",
                  fontWeight: 800,
                  color: "#0F172A",
                  letterSpacing: "-0.02em",
                }}
              >
                Plant4future.social
              </span>
              <span
                style={{
                  fontSize: "17px",
                  fontWeight: 500,
                  color: "#475569",
                }}
              >
                Plant Today For a Greener Tomorrow
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "#ECFDF5",
              border: "1.5px solid #BBF7D0",
              borderRadius: "9999px",
              padding: "10px 22px",
              color: "#15803D",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#15803D",
              }}
            />
            <span>Lahore, Pakistan</span>
          </div>
        </div>

        {/* Center Main Content: Headline + Telemetry Card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "44px",
          }}
        >
          {/* Left Headline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "56px",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#0F172A",
              }}
            >
              <span>Cooling Lahore,</span>
              <span style={{ color: "#15803D" }}>one honest tree</span>
              <span>at a time.</span>
            </div>

            <p
              style={{
                marginTop: "22px",
                fontSize: "22px",
                lineHeight: 1.4,
                color: "#475569",
                maxWidth: "580px",
              }}
            >
              Sponsor native shade trees with 24-month care, protective guards,
              and GPS-verified planting proof.
            </p>
          </div>

          {/* Right Pilot Stats Card */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "390px",
              backgroundColor: "#F8FAFC",
              border: "1.5px solid #E2E8F0",
              borderRadius: "24px",
              padding: "28px 30px",
              gap: "18px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #E2E8F0",
                paddingBottom: "14px",
              }}
            >
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#475569",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                Lahore Phase 1 Pilot
              </span>
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#15803D",
                }}
              >
                Live Log
              </span>
            </div>

            {/* Progress */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontSize: "42px",
                    fontWeight: 800,
                    color: "#0F172A",
                  }}
                >
                  52
                </span>
                <span style={{ fontSize: "18px", color: "#475569", fontWeight: 600 }}>
                  / 250 pilot trees
                </span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: "12px",
                  backgroundColor: "#E2E8F0",
                  borderRadius: "9999px",
                  display: "flex",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "21%",
                    height: "100%",
                    backgroundColor: "#15803D",
                    borderRadius: "9999px",
                  }}
                />
              </div>
            </div>

            {/* Key Metrics */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                paddingTop: "6px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "14px", color: "#475569" }}>
                  Per Tree
                </span>
                <span
                  style={{ fontSize: "22px", fontWeight: 800, color: "#15803D" }}
                >
                  PKR 1,500
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "14px", color: "#475569" }}>
                  Pilot Sites
                </span>
                <span
                  style={{ fontSize: "22px", fontWeight: 800, color: "#0F172A" }}
                >
                  4 in Lahore
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1.5px solid #E2E8F0",
            paddingTop: "20px",
            fontSize: "18px",
            color: "#475569",
            fontWeight: 600,
          }}
        >
          <span>Neem · Amaltas · Sukhchain · Pilkan · Arjun</span>
          <span style={{ color: "#15803D", fontWeight: 700 }}>
            Sponsor a tree at plant4future.social
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
