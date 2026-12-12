import React from "react";
import { BUBBLY_COLORS, BUBBLY_FONT } from "../theme";

type PhoneFrame25DProps = {
  readonly children: React.ReactNode;
  readonly width?: number;
  readonly height?: number;
  readonly rotateY?: number;
  readonly rotateX?: number;
  readonly rotateZ?: number;
  readonly scale?: number;
  readonly floatY?: number;
  readonly darkStatusBar?: boolean;
  readonly sheenPos?: number; // -0.4 to 1.4 diagonal glass reflection sheen sweep
};

/**
 * Multi-layer 3D smartphone chassis with visible side-bezel depth,
 * multi-layered contact shadows, metallic rim, and moving diagonal glass reflection sheen.
 */
export const PhoneFrame25D: React.FC<PhoneFrame25DProps> = ({
  children,
  width = 390,
  height = 800,
  rotateY = -14,
  rotateX = 7,
  rotateZ = -2,
  scale = 1,
  floatY = 0,
  darkStatusBar = true,
  sheenPos = 0.2,
}) => {
  const outerRadius = 54;
  const bezel = 12;
  const innerRadius = outerRadius - 10;
  const sideShiftX = rotateY <= 0 ? 15 : -15;

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        transform: `perspective(1550px) translateY(${floatY}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
        transformStyle: "preserve-3d",
        fontFamily: BUBBLY_FONT,
      }}
    >
      {/* Layer 1: Deep ambient ground contact shadow */}
      <div
        style={{
          position: "absolute",
          left: 16,
          right: 16,
          top: 28,
          bottom: -26,
          borderRadius: outerRadius + 10,
          boxShadow: "0 44px 86px rgba(28, 25, 23, 0.28), 0 14px 28px rgba(28, 25, 23, 0.14)",
          transform: "translateZ(-28px)",
        }}
      />

      {/* Layer 2: Back extruded titanium/obsidian side-bezel depth plate */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: outerRadius,
          background: "linear-gradient(145deg, #57534e 0%, #292524 45%, #1c1917 100%)",
          transform: `translate3d(${sideShiftX}px, 12px, -18px)`,
          border: "1.5px solid rgba(255,255,255,0.16)",
        }}
      />

      {/* Layer 3: Mid bevel step for machined aluminum thickness */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: outerRadius,
          background: "linear-gradient(160deg, #44403c 0%, #1c1917 60%)",
          transform: `translate3d(${sideShiftX * 0.5}px, 6px, -9px)`,
        }}
      />

      {/* Side hardware buttons (volume + power) */}
      <div
        style={{
          position: "absolute",
          right: -4,
          top: 176,
          width: 4,
          height: 68,
          borderRadius: 4,
          backgroundColor: "#57534e",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -4,
          top: 155,
          width: 4,
          height: 44,
          borderRadius: 4,
          backgroundColor: "#57534e",
        }}
      />

      {/* Main obsidian aluminum frame */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: outerRadius,
          backgroundColor: BUBBLY_COLORS.neutral900,
          padding: bezel,
          boxSizing: "border-box",
          border: "2px solid #57534e",
          overflow: "hidden",
        }}
      >
        {/* Subtle metallic chamfer highlight */}
        <div
          style={{
            position: "absolute",
            inset: 2,
            borderRadius: outerRadius - 2,
            border: "1px solid rgba(255,255,255,0.18)",
            pointerEvents: "none",
          }}
        />

        {/* Screen viewport */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: innerRadius,
            backgroundColor: BUBBLY_COLORS.white,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Status bar + Dynamic Island */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 44,
              zIndex: 30,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 24px",
              color: darkStatusBar ? BUBBLY_COLORS.white : BUBBLY_COLORS.neutral900,
              fontSize: 12.5,
              fontWeight: 700,
              pointerEvents: "none",
            }}
          >
            <span>9:41</span>
            <div
              style={{
                width: 96,
                height: 24,
                borderRadius: 999,
                backgroundColor: "#090807",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 1.5, height: 10 }}>
                <div style={{ width: 2.5, height: 4, borderRadius: 1, backgroundColor: "currentColor" }} />
                <div style={{ width: 2.5, height: 6, borderRadius: 1, backgroundColor: "currentColor" }} />
                <div style={{ width: 2.5, height: 8, borderRadius: 1, backgroundColor: "currentColor" }} />
                <div style={{ width: 2.5, height: 10, borderRadius: 1, backgroundColor: "currentColor" }} />
              </div>
              <div
                style={{
                  width: 19,
                  height: 10,
                  borderRadius: 3,
                  border: "1.5px solid currentColor",
                  padding: 1.5,
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <div style={{ width: "80%", height: "100%", borderRadius: 1, backgroundColor: "currentColor" }} />
              </div>
            </div>
          </div>

          {/* Screen content */}
          <div style={{ flex: 1, position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            {children}
          </div>

          {/* Moving diagonal glass reflection sheen */}
          <div
            style={{
              position: "absolute",
              top: -height * 0.25,
              left: `${sheenPos * 100}%`,
              width: 150,
              height: height * 1.5,
              background:
                "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.16) 50%, rgba(255,255,255,0) 100%)",
              transform: "rotate(24deg)",
              pointerEvents: "none",
              zIndex: 25,
            }}
          />

          {/* Home indicator */}
          <div
            style={{
              position: "absolute",
              bottom: 7,
              left: "50%",
              transform: "translateX(-50%)",
              width: 112,
              height: 4.5,
              borderRadius: 999,
              backgroundColor: darkStatusBar ? "rgba(255,255,255,0.28)" : "rgba(28,25,23,0.22)",
              zIndex: 30,
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    </div>
  );
};
