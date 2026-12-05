import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#244b3b",
        borderRadius: "38px",
        display: "flex",
        height: "100%",
        justifyContent: "center",
        overflow: "hidden",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          background: "#e9a978",
          borderRadius: "50%",
          height: "35px",
          position: "absolute",
          right: "24px",
          top: "23px",
          width: "35px",
        }}
      />
      <div
        style={{
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          height: "95px",
          justifyContent: "flex-end",
          position: "relative",
          width: "130px",
        }}
      >
        <div
          style={{
            background: "#fcfbf7",
            borderRadius: "8px 8px 2px 2px",
            height: "43px",
            width: "98px",
          }}
        />
        <div
          style={{
            background: "#e9a978",
            borderRadius: "5px",
            height: "12px",
            marginTop: "-2px",
            width: "130px",
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", width: "95px" }}>
          <div
            style={{
              background: "#20362e",
              border: "7px solid #fcfbf7",
              borderRadius: "50%",
              height: "34px",
              marginTop: "-2px",
              width: "34px",
            }}
          />
          <div
            style={{
              background: "#20362e",
              border: "7px solid #fcfbf7",
              borderRadius: "50%",
              height: "34px",
              marginTop: "-2px",
              width: "34px",
            }}
          />
        </div>
      </div>
    </div>,
    size,
  );
}
