import { CSSProperties } from "react";

const CONTENT =
  "UPF 50+ Protection · Free Delivery · 8 Colors · Free Returns · Dermatologist Approved · Machine Washable · Free Size · ";

interface MarqueeTickerProps {
  variant?: "light" | "dark";
}

export default function MarqueeTicker({ variant = "light" }: MarqueeTickerProps) {
  const bg = variant === "dark" ? "#7a4900" : "#f5f5dc";
  const textColor = variant === "dark" ? "#ffffff" : "#7a4900";
  const borderColor = variant === "dark" ? "rgba(255,255,255,0.1)" : "rgba(122,73,0,0.1)";

  const trackStyle: CSSProperties = {
    display: "flex",
    width: "max-content",
    animation: "marquee 32s linear infinite",
    willChange: "transform",
  };

  const spanStyle: CSSProperties = {
    fontFamily: "var(--font-jost), system-ui, sans-serif",
    fontSize: "10px",
    letterSpacing: "0.28em",
    textTransform: "uppercase",
    color: textColor,
    opacity: variant === "dark" ? 0.75 : 0.55,
    whiteSpace: "nowrap",
    paddingRight: 0,
  };

  return (
    <div
      aria-hidden="true"
      style={{
        backgroundColor: bg,
        borderTop: `1px solid ${borderColor}`,
        borderBottom: `1px solid ${borderColor}`,
        overflow: "hidden",
        padding: "11px 0",
      }}
    >
      <div style={trackStyle}>
        <span style={spanStyle}>{CONTENT}</span>
        <span style={spanStyle}>{CONTENT}</span>
      </div>
    </div>
  );
}
