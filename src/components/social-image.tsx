export default function SocialImage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div
      style={{
        alignItems: "center",
        background: "#f5f2e9",
        color: "#20362e",
        display: "flex",
        height: "100%",
        overflow: "hidden",
        padding: "72px",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          background: "#e6b07f",
          borderRadius: "50%",
          height: "450px",
          position: "absolute",
          right: "-55px",
          top: "90px",
          width: "450px",
        }}
      />
      <div
      style={{
        background: "#244b3b",
        borderRadius: "50%",
        height: "340px",
        position: "absolute",
        right: "55px",
        top: "160px",
        width: "340px",
      }}
      />
      <div
      style={{
        background: "#fffefa",
        borderRadius: "12px 12px 5px 5px",
        height: "72px",
        position: "absolute",
        right: "105px",
        top: "285px",
        width: "240px",
      }}
      />
      <div
      style={{
        background: "#f0ad79",
        borderRadius: "8px",
        height: "34px",
        position: "absolute",
        right: "83px",
        top: "348px",
        width: "285px",
      }}
      />
      <div
      style={{
        background: "#20362e",
        border: "10px solid #f5f2e9",
        borderRadius: "50%",
        height: "70px",
        position: "absolute",
        right: "125px",
        top: "370px",
        width: "70px",
      }}
      />
      <div
      style={{
        background: "#20362e",
        border: "10px solid #f5f2e9",
        borderRadius: "50%",
        height: "70px",
        position: "absolute",
        right: "290px",
        top: "370px",
        width: "70px",
      }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          position: "relative",
        width: "78%",
        }}
      >
        <div style={{ alignItems: "center", display: "flex", gap: "16px" }}>
          <div
            style={{
              alignItems: "center",
              background: "#244b3b",
              borderRadius: "12px",
              color: "#fcfbf7",
              display: "flex",
              fontSize: "30px",
              fontWeight: 700,
              height: "54px",
              justifyContent: "center",
              width: "54px",
            }}
          >
            C
          </div>
          <div style={{ display: "flex", fontSize: "34px", fontWeight: 700 }}>
            CART<span style={{ color: "#829975" }}>SCOUT</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "780px" }}>
          <div style={{ fontFamily: "Georgia", fontSize: "62px", lineHeight: 1.04 }}>
            {title}
          </div>
          <div style={{ color: "#52675a", fontSize: "24px", lineHeight: 1.35 }}>
            {description}
          </div>
        </div>
        <div style={{ color: "#52675a", fontSize: "20px", letterSpacing: "0.12em" }}>
          CARTSCOUT.CO.ZA · SOUTH AFRICA
        </div>
      </div>
    </div>
  );
}
