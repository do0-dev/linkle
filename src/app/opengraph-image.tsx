import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "LINKLE — 동아리와 업체를 잇고, 협찬의 실행을 증명해요";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// 공유 미리보기에 쓰는 글자만 남긴 Pretendard Bold (SIL OFL)
export default async function OpengraphImage() {
  const font = await readFile(join(process.cwd(), "src/app/_og/pretendard-bold-subset.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#182b49",
          color: "white",
          fontFamily: "Pretendard",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex" }}>
            <div style={{ width: 44, height: 44, borderRadius: 22, background: "#3b78f2" }} />
            <div style={{ width: 44, height: 44, borderRadius: 22, background: "#dbe7fd", marginLeft: -16 }} />
          </div>
          <div style={{ fontSize: 44, letterSpacing: -1 }}>LINKLE</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,0.7)" }}>대학 동아리 × 제휴업체</div>
          <div style={{ fontSize: 66, lineHeight: 1.25, letterSpacing: -2, display: "flex", flexDirection: "column" }}>
            <span>동아리와 업체를 잇고,</span>
            <span>협찬의 실행을 증명해요</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
          <span style={{ color: "rgba(255,255,255,0.8)" }}>제휴 매칭 · Bump 참여 인증 · 성과 리포트</span>
          <span style={{ background: "#1c60ef", padding: "12px 26px", borderRadius: 999 }}>로그인 없이 바로 체험</span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Pretendard", data: font, weight: 700, style: "normal" }] },
  );
}
