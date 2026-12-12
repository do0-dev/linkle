import { describe, expect, it } from "vitest";
import { extractQrToken, geolocationErrorCode } from "./bump";
import { parseContext, resolveContext, serializeContext } from "./context";
import { classifyLocation, formatDistance, haversineMeters } from "./geo";
import {
  availableActions,
  canTransition,
  PARTNERSHIP_STATUSES,
  processStepIndex,
} from "./partnership";
import { resolveRelative } from "../demo/relative-time";

describe("haversineMeters", () => {
  it("같은 지점은 0m", () => {
    expect(
      haversineMeters(
        { lat: 37.5864, lng: 127.0291 },
        { lat: 37.5864, lng: 127.0291 },
      ),
    ).toBe(0);
  });
  it("위도 0.001도 ≈ 111m", () => {
    const d = haversineMeters(
      { lat: 37.5864, lng: 127.0291 },
      { lat: 37.5874, lng: 127.0291 },
    );
    expect(d).toBeGreaterThan(110);
    expect(d).toBeLessThan(112);
  });
  it("서울시청–인천시청 직선거리 약 27km", () => {
    const d = haversineMeters(
      { lat: 37.5663, lng: 126.9779 },
      { lat: 37.4563, lng: 126.7052 },
    );
    expect(d / 1000).toBeGreaterThan(25);
    expect(d / 1000).toBeLessThan(29);
  });
});

describe("classifyLocation (DB private.classify_location 과 동일 규칙)", () => {
  it.each([
    [40, 15, 100, 100, "success"],
    [100, 30, 100, 100, "success"],
    [130, 50, 100, 100, "uncertain"],
    [800, 20, 100, 100, "too_far"],
    [10, 150, 100, 100, "low_accuracy"],
    [151, 50, 100, 100, "too_far"],
  ] as const)("거리 %im, 정확도 %im, 반경 %im → %s", (d, a, r, m, expected) => {
    expect(classifyLocation(d, a, r, m)).toBe(expected);
  });
  it("거리 표기", () => {
    expect(formatDistance(83.4)).toBe("83m");
    expect(formatDistance(1530)).toBe("1.5km");
  });
});

describe("제휴 상태 머신", () => {
  it("업체만 리포트를 승인할 수 있다", () => {
    expect(canTransition("report_submitted", "completed", "business")).toBe(
      true,
    );
    expect(canTransition("report_submitted", "completed", "club")).toBe(false);
  });
  it("확정 전에는 진행 단계로 갈 수 없다", () => {
    expect(canTransition("proposed", "in_progress", "club")).toBe(false);
    expect(canTransition("negotiating", "in_progress", "club")).toBe(false);
  });
  it("종료 상태에서는 어떤 전이도 없다", () => {
    for (const from of ["completed", "declined", "cancelled"] as const) {
      for (const to of PARTNERSHIP_STATUSES) {
        expect(
          canTransition(from, to, "club") ||
            canTransition(from, to, "business"),
        ).toBe(false);
      }
    }
  });
  it("내가 낸 조건이 대기 중이면 수락·재제안 버튼이 없다", () => {
    const a = availableActions("proposed", "club", "club", {
      proposedBy: "club",
    });
    expect(a).not.toContain("accept_terms");
    expect(a).not.toContain("counter");
    expect(a).toContain("cancel");
    expect(a).not.toContain("decline");
  });
  it("상대 조건이 대기 중이면 수락·수정 제안·거절 가능", () => {
    expect(
      availableActions("proposed", "business", "club", { proposedBy: "club" }),
    ).toEqual(
      expect.arrayContaining(["accept_terms", "counter", "decline", "cancel"]),
    );
  });
  it("확정 후 변경 요청에는 수락/거절만", () => {
    expect(
      availableActions("confirmed", "business", "club", { proposedBy: "club" }),
    ).toEqual(expect.arrayContaining(["accept_terms", "reject_terms"]));
    expect(availableActions("confirmed", "club", "club", null)).toEqual(
      expect.arrayContaining(["request_amendment", "start"]),
    );
  });
  it("진행 단계 인덱스", () => {
    expect(processStepIndex("confirmed")).toBe(4);
    expect(processStepIndex("completed")).toBe(9);
    expect(processStepIndex("cancelled")).toBe(-1);
  });
});

describe("활동 컨텍스트", () => {
  const club = "c1000000-0000-4000-8000-000000000001";
  const biz = "b1000000-0000-4000-8000-000000000001";
  it("직렬화 왕복", () => {
    for (const ctx of [
      { kind: "member" as const },
      { kind: "club" as const, clubId: club },
      { kind: "business" as const, businessId: biz },
    ]) {
      expect(parseContext(serializeContext(ctx))).toEqual(ctx);
    }
  });
  it("변조된 쿠키는 무시", () => {
    expect(parseContext("admin")).toBeNull();
    expect(parseContext("club:not-a-uuid")).toBeNull();
    expect(parseContext("club:" + club + "' or 1=1")).toBeNull();
  });
  it("권한 없는 동아리 컨텍스트를 요청하면 부원 모드로", () => {
    expect(
      resolveContext(
        { kind: "club", clubId: club },
        { staffClubIds: [], businessIds: [], intent: "member" },
      ),
    ).toEqual({ kind: "member" });
    expect(
      resolveContext(
        { kind: "club", clubId: club },
        { staffClubIds: [club], businessIds: [], intent: "member" },
      ),
    ).toEqual({ kind: "club", clubId: club });
  });
  it("업체 의도 사용자는 기본으로 업체 컨텍스트", () => {
    expect(
      resolveContext(null, {
        staffClubIds: [],
        businessIds: [biz],
        intent: "business",
      }),
    ).toEqual({ kind: "business", businessId: biz });
  });
});

describe("QR 토큰 추출", () => {
  const token = "L1." + "a".repeat(32) + ".123456." + "b".repeat(32);
  it("토큰 문자열과 URL 형태 모두 허용", () => {
    expect(extractQrToken(token)).toBe(token);
    expect(extractQrToken(`https://linkle.app/bump/scan?t=${token}`)).toBe(
      token,
    );
  });
  it("그 외는 거부", () => {
    expect(extractQrToken("https://evil.example")).toBeNull();
    expect(extractQrToken(token + "x")).toBeNull();
  });
  it("위치 오류 코드 매핑", () => {
    expect(geolocationErrorCode(1)).toBe("permission_denied");
    expect(geolocationErrorCode(3)).toBe("timeout");
  });
});

describe("데모 상대 날짜", () => {
  it("KST 기준 날짜/시간 계산", () => {
    const now = new Date("2026-12-31T16:30:00Z"); // KST 2027-01-01 01:30
    expect(resolveRelative({ __rel: true, days: 0 }, now)).toBe("2027-01-01");
    expect(resolveRelative({ __rel: true, days: 1, time: "09:00" }, now)).toBe(
      "2027-01-02T00:00:00.000Z",
    );
  });
});
