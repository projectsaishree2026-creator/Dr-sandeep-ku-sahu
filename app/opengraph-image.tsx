import { ImageResponse } from "next/og";

export const alt = "Dr. Sandeep Kumar Sahu – Endocrinologist in Cuttack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #10395E 0%, #1B6CA8 55%, #0BA898 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, opacity: 0.85, marginBottom: 24, display: "flex" }}>
          SAI SHREE POLYCLINIC · Mangalabag, Cuttack
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.1, display: "flex" }}>
          Dr. Sandeep Kumar Sahu
        </div>
        <div style={{ fontSize: 44, fontWeight: 600, marginTop: 16, display: "flex" }}>
          Endocrinologist · MBBS, MD, DM (Endocrinology)
        </div>
        <div style={{ fontSize: 32, marginTop: 40, opacity: 0.9, display: "flex" }}>
          Diabetes · Thyroid · PCOS · Obesity · Hormonal Disorders
        </div>
      </div>
    ),
    size
  );
}
