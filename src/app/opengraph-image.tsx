import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Linkle 링클 — 동아리와 업체를 잇고, 협찬의 실행을 증명해요";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// 공유 미리보기에 쓰는 글자만 남긴 Pretendard Bold (SIL OFL) + 공식 로고
export default async function OpengraphImage() {
  const [font, logo] = await Promise.all([
    readFile(join(process.cwd(), "src/app/_og/pretendard-bold-subset.ttf")),
    readFile(join(process.cwd(), "src/app/_og/lockup.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 72,
        padding: "0 90px",
        background: "#ffffff",
        fontFamily: "Pretendard",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logoSrc} width={330} height={321} alt="" />
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 28, color: "#0054e9" }}>
          대학 동아리 × 제휴업체
        </div>
        <div
          style={{
            fontSize: 58,
            lineHeight: 1.25,
            letterSpacing: -2,
            color: "#182b49",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>동아리와 업체를 잇고,</span>
          <span>협찬의 실행을 증명해요</span>
        </div>
        <div style={{ fontSize: 26, color: "#5b6576" }}>
          제휴 매칭 · Bump 참여 인증 · 성과 리포트
        </div>
        <div style={{ display: "flex", marginTop: 8 }}>
          <span
            style={{
              background: "#0054e9",
              color: "white",
              fontSize: 26,
              padding: "12px 26px",
              borderRadius: 999,
            }}
          >
            로그인 없이 바로 체험
          </span>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Pretendard", data: font, weight: 700, style: "normal" }],
    },
  );
}
