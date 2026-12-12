"use client";

import {
  BumpSuccess,
  type BumpSuccessInfo,
} from "@/components/bump/bump-success";
import { bumpedWith, leagueRows } from "@/demo/league";

import {
  CheckCircle2,
  Loader2,
  MapPin,
  QrCode,
  Smartphone,
  TriangleAlert,
  Vibrate,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Textarea } from "@/components/ui/input";
import { ListSkeleton } from "@/components/ui/skeleton";
import { clubById, MEMBER_ID } from "@/demo/directory";
import * as E from "@/demo/engine";
import { useDemo } from "@/demo/store";
import { extractDemoToken, verifyToken } from "@/demo/token";
import type { DemoState, DSession } from "@/demo/types";
import {
  BUMP_RESULT,
  GEOLOCATION_FAILURE,
  type BumpResultCode,
  type GeolocationFailure,
} from "@/lib/domain/bump";
import { formatDistance } from "@/lib/domain/geo";
import { cn, formatTime } from "@/lib/utils";
import { SwitchRoleButton } from "./partnership-detail";
import { QrScanner } from "./qr-scanner";
import { measurePosition } from "./use-geolocation";
import {
  motionSupport,
  requestMotionPermission,
  useMotionSeen,
  useShake,
} from "@/components/bump/use-shake";

const CLAIM_MS = 90000;

type Phase =
  | { k: "intro" }
  | { k: "scan" }
  | { k: "shake"; sensor: "ok" | "denied" | "none" }
  | { k: "locating" }
  | {
      k: "result";
      code: BumpResultCode;
      distanceM?: number;
      accuracyM?: number;
      anchored?: boolean;
      success?: BumpSuccessInfo;
    }
  | { k: "geo_error"; code: GeolocationFailure }
  | { k: "camera_error"; reason: "permission" | "unavailable" };

/**
 * 부원 Bump 인증 흐름.
 * 1) 운영진 화면 QR 스캔 → 그 순간 15초 토큰 검증, 90초짜리 확인증(claim) 발급
 * 2) 곧바로 현재 위치 1회 측정 → 활동 장소와 거리 판정
 * QR 만료(15초)와 GPS 측정 시간(최대 15초)이 겹쳐 실패하지 않도록 단계를 나눴다.
 */
export function BumpCheckFlow({
  sessionId,
  preVerifiedAt,
  shaken,
}: {
  sessionId: string;
  preVerifiedAt?: number;
  /** Bump 홈에서 이미 흔들어서 들어온 경우 */
  shaken?: boolean;
}) {
  const { state, run } = useDemo();
  const [phase, setPhase] = useState<Phase>(
    preVerifiedAt ? { k: "locating" } : { k: "intro" },
  );
  const claimAt = useRef<number | null>(preVerifiedAt ?? null);
  const method = useRef<"qr_gps" | "shake_gps">("qr_gps");
  const [manualOpen, setManualOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [manualMsg, setManualMsg] = useState<string | null>(null);
  const started = useRef(false);

  const ses = state?.sessions.find((s) => s.id === sessionId);

  const locate = async () => {
    setPhase({ k: "locating" });
    let pos;
    try {
      pos = await measurePosition();
    } catch (code) {
      return setPhase({ k: "geo_error", code: code as GeolocationFailure });
    }
    if (!claimAt.current || Date.now() - claimAt.current > CLAIM_MS)
      return setPhase({ k: "result", code: "claim_expired" });
    let outcome: E.CheckinOutcome = { status: "session_not_active" };
    let before: DemoState | null = null;
    let after: DemoState | null = null;
    run((s) => {
      before = s;
      const r = E.checkin(s, sessionId, pos, new Date(), method.current);
      outcome = r.outcome;
      after = r.state;
      return r.state;
    });
    const o = outcome as E.CheckinOutcome;
    let success: BumpSuccessInfo | undefined;
    if (o.status === "success" && before && after && ses) {
      const now = new Date();
      const b = leagueRows(before, now, "week", "points").find(
        (r) => r.clubId === ses.clubId,
      );
      const a = leagueRows(after, now, "week", "points").find(
        (r) => r.clubId === ses.clubId,
      );
      success = {
        clubName: clubById(ses.clubId)?.name ?? "",
        sessionTitle: ses.title,
        rankBefore: b?.rank ?? null,
        rankAfter: a?.rank ?? null,
        pointsBefore: b?.points ?? 0,
        pointsAfter: a?.points ?? 0,
        gapToNext: a?.gapToNext ?? null,
        friendIds: [...new Set(bumpedWith(after, ses.id).map((c) => c.userId))],
        detail: `${method.current === "shake_gps" ? "흔들기 · " : ""}${o.anchored ? "체험 세션: 이 위치를 활동 장소로 정했어요" : o.distanceM != null ? `활동 장소에서 약 ${formatDistance(o.distanceM)}` : ""}${pos.accuracyM ? ` · 측정 정확도 ±${Math.round(pos.accuracyM)}m` : ""} · 이 기기 안에서 판정했어요`,
      };
    }
    setPhase({
      k: "result",
      code: o.status as BumpResultCode,
      distanceM: "distanceM" in o ? o.distanceM : undefined,
      accuracyM: pos.accuracyM,
      anchored: o.status === "success" ? o.anchored : undefined,
      success,
    });
  };

  // QR 링크로 들어왔거나 Bump 홈에서 흔들어서 들어온 경우: 바로 위치 측정
  useEffect(() => {
    if ((preVerifiedAt || shaken) && state && !started.current) {
      started.current = true;
      const target = state.sessions.find((x) => x.id === sessionId);
      const viaShake = Boolean(shaken && !preVerifiedAt);
      if (!viaShake || target?.allowShake !== false) {
        if (viaShake) {
          method.current = "shake_gps";
          claimAt.current = Date.now();
        }
        queueMicrotask(() => void locate());
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 최초 1회
  }, [preVerifiedAt, shaken, state]);

  const onShake = () => {
    method.current = "shake_gps";
    claimAt.current = Date.now();
    void locate();
  };
  // 권한 응답과 상관없이 센서 값이 들어오면 흔들기를 쓸 수 있는 기기로 본다
  const motionSeen = useMotionSeen(phase.k === "shake");
  const sensor =
    phase.k === "shake" ? (motionSeen ? "ok" : phase.sensor) : "none";
  useShake(phase.k === "shake" && sensor !== "none", onShake);
  const startShake = async () => {
    const support = motionSupport();
    if (support === "unsupported")
      return setPhase({ k: "shake", sensor: "none" });
    const ok = await requestMotionPermission();
    setPhase({ k: "shake", sensor: ok ? "ok" : "denied" });
  };

  if (!state) return <ListSkeleton rows={4} />;
  if (!ses) {
    return (
      <div className="bg-white">
        <EmptyState
          title="세션을 찾을 수 없어요"
          description="운영진 화면의 QR을 다시 스캔해 주세요."
          action={
            <Button asChild variant="secondary">
              <Link href="/bump">Bump 홈</Link>
            </Button>
          }
        />
      </div>
    );
  }
  if (state.role.kind !== "member") {
    return (
      <div className="bg-white px-5 py-8 text-center">
        <p className="text-body text-gray-800">
          Bump 인증은 부원 역할에서 할 수 있어요.
        </p>
        <div className="mt-4 flex justify-center">
          <SwitchRoleButton
            ctx={{ kind: "member" }}
            label="부원(이지훈)으로 바꾸기"
          />
        </div>
      </div>
    );
  }

  const shakeAllowed = ses.allowShake !== false;
  const already = state.checkins.find(
    (c) => c.sessionId === ses.id && c.userId === MEMBER_ID,
  );
  const onScanned = async (text: string) => {
    const token = extractDemoToken(text);
    const v = token
      ? await verifyToken(token)
      : ({ ok: false, code: "invalid_token" } as const);
    if (!v.ok) return setPhase({ k: "result", code: v.code });
    if (v.session.id !== ses.id)
      return setPhase({ k: "result", code: "invalid_token" });
    method.current = "qr_gps";
    claimAt.current = Date.now();
    void locate();
  };
  const simulateQr = () => {
    method.current = "qr_gps";
    claimAt.current = Date.now();
    void locate();
  };

  return (
    <div className="flex flex-col gap-2">
      <SessionHeader ses={ses} />

      {already && phase.k !== "result" ? (
        <section className="bg-white px-5 py-8 text-center">
          <CheckCircle2
            className="mx-auto size-12 text-success-600"
            aria-hidden
          />
          <p className="mt-3 text-title font-bold text-gray-900">
            이미 Bump 했어요
          </p>
          <p className="mt-1 text-label text-gray-600">
            {formatTime(already.at)} ·{" "}
            {already.method === "manual"
              ? "운영진 수동 승인"
              : `${already.method === "shake_gps" ? "흔들기+위치" : "QR+위치"} 인증${already.distanceM != null ? ` · 활동 장소에서 ${formatDistance(already.distanceM)}` : ""}`}
          </p>
          <Button asChild variant="secondary" className="mt-5">
            <Link href="/bump">내 Bump 기록 보기</Link>
          </Button>
        </section>
      ) : (
        <section className="bg-white px-5 py-6">
          <Steps phase={phase} />

          {phase.k === "intro" && (
            <div className="mt-5">
              {shakeAllowed && (
                <>
                  <Button size="lg" block onClick={startShake}>
                    <Vibrate aria-hidden />
                    흔들어서 Bump 하기
                  </Button>
                  <p className="mt-2 text-center text-caption text-gray-500">
                    폰을 두세 번 흔들면 현재 위치를 확인해 바로 인증해요
                  </p>
                  <div className="my-5 flex items-center gap-3 text-caption text-gray-400">
                    <span className="h-px flex-1 bg-gray-150" aria-hidden />
                    또는
                    <span className="h-px flex-1 bg-gray-150" aria-hidden />
                  </div>
                </>
              )}
              <ul className="flex flex-col gap-2 text-label text-gray-700">
                <li className="flex gap-2">
                  <QrCode
                    className="mt-0.5 size-4 shrink-0 text-brand-600"
                    aria-hidden
                  />
                  {shakeAllowed
                    ? "운영진 화면의 QR을 스캔하면 현장에 있다는 증거가 하나 더 남아요. QR은 15초마다 바뀌어요."
                    : "이 활동은 운영진이 QR 인증만 허용했어요. QR은 15초마다 바뀌어서 사진으로 공유할 수 없어요."}
                </li>
                <li className="flex gap-2">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-brand-600"
                    aria-hidden
                  />
                  어느 방법이든 현재 위치를 한 번 확인해요. 좌표는 거리 계산에만
                  쓰고 저장하지 않아요.
                </li>
              </ul>
              <Button
                size="lg"
                block
                variant={shakeAllowed ? "outline" : "primary"}
                className="mt-5"
                onClick={() => setPhase({ k: "scan" })}
              >
                QR 스캔하고 Bump 하기
              </Button>
              <button
                type="button"
                onClick={simulateQr}
                className="mt-3 w-full text-center text-label text-gray-500 underline underline-offset-2"
              >
                {ses.anchorOnFirstCheckin
                  ? "체험 세션: QR 확인을 체험용으로 대신하고 위치 확인하기"
                  : "같은 기기로 체험 중이에요: QR 확인을 체험용으로 대신하기"}
              </button>
            </div>
          )}

          {phase.k === "shake" && (
            <div className="mt-6 flex flex-col items-center text-center">
              <span
                aria-hidden
                className={cn(
                  "flex size-24 items-center justify-center rounded-full bg-brand-50 text-brand-600",
                  sensor === "ok" && "shake-wiggle",
                )}
              >
                <Smartphone className="size-11" strokeWidth={1.6} />
              </span>
              <p className="mt-4 text-title font-bold text-gray-900">
                {sensor === "ok"
                  ? "폰을 두세 번 흔들어 주세요"
                  : sensor === "denied"
                    ? "동작 감지 권한이 꺼져 있어요"
                    : "이 기기는 흔들기를 감지할 수 없어요"}
              </p>
              <p className="mt-1 text-label text-gray-600">
                {sensor === "ok"
                  ? "흔들림을 느끼면 바로 위치를 확인해요"
                  : "아래 버튼으로 같은 인증을 할 수 있어요"}
              </p>
              <Button
                variant={sensor === "ok" ? "ghost" : "primary"}
                size="lg"
                block
                className="mt-6"
                onClick={onShake}
              >
                {sensor === "ok"
                  ? "흔들기 어려우면 눌러서 Bump"
                  : "눌러서 Bump 하기"}
              </Button>
              <p className="mt-3 text-caption text-gray-500">
                흔들기 인증은 QR 없이 위치만 확인해요. 운영진은 활동마다 흔들기
                인증을 끌 수 있어요.
              </p>
            </div>
          )}

          {phase.k === "scan" && (
            <div className="mt-5">
              <QrScanner
                onResult={onScanned}
                onError={(reason) => setPhase({ k: "camera_error", reason })}
              />
              <p className="mt-3 text-center text-label text-gray-600">
                운영진 화면의 QR을 네모 안에 맞춰주세요
              </p>
              <button
                type="button"
                onClick={simulateQr}
                className="mt-3 w-full text-center text-label text-gray-500 underline underline-offset-2"
              >
                같은 기기로 체험 중이에요: QR 확인을 체험용으로 대신하기
              </button>
            </div>
          )}

          {phase.k === "camera_error" && (
            <Notice
              title={
                phase.reason === "permission"
                  ? "카메라 권한이 꺼져 있어요"
                  : "카메라를 쓸 수 없어요"
              }
              body="휴대폰 기본 카메라 앱으로 QR을 찍어도 바로 인증 화면이 열려요. 그래도 안 되면 운영진에게 수동 확인을 요청하세요."
            >
              <Button variant="outline" onClick={() => setPhase({ k: "scan" })}>
                다시 시도
              </Button>
              <Button variant="ghost" onClick={() => setManualOpen(true)}>
                수동 확인 요청
              </Button>
            </Notice>
          )}

          {phase.k === "locating" && (
            <div className="mt-6 flex flex-col items-center gap-2 py-4 text-center">
              <Loader2
                className="size-8 animate-spin text-brand-600"
                aria-hidden
              />
              <p className="text-body font-semibold text-gray-900">
                현재 위치를 확인하고 있어요
              </p>
              <p className="text-label text-gray-500">
                위치 권한을 물으면 ‘허용’을 눌러주세요. 최대 15초 걸려요.
              </p>
            </div>
          )}

          {phase.k === "geo_error" && (
            <Notice
              title={GEOLOCATION_FAILURE[phase.code].title}
              body={GEOLOCATION_FAILURE[phase.code].body}
            >
              <Button
                variant="outline"
                onClick={() =>
                  claimAt.current && Date.now() - claimAt.current < CLAIM_MS
                    ? locate()
                    : setPhase({ k: "scan" })
                }
              >
                다시 측정
              </Button>
              <Button variant="ghost" onClick={() => setManualOpen(true)}>
                수동 확인 요청
              </Button>
            </Notice>
          )}

          {phase.k === "result" && (
            <ResultView
              phase={phase}
              onRemeasure={() =>
                claimAt.current && Date.now() - claimAt.current < CLAIM_MS
                  ? locate()
                  : setPhase({ k: "scan" })
              }
              onRescan={() => setPhase({ k: "scan" })}
              onManual={() => setManualOpen(true)}
            />
          )}
        </section>
      )}

      {!already && (
        <section className="bg-white px-5 py-4">
          {!manualOpen ? (
            <button
              type="button"
              className="text-label text-gray-600 underline underline-offset-2"
              onClick={() => setManualOpen(true)}
            >
              현장에 있는데 인증이 안 되나요? 운영진에게 수동 확인 요청
            </button>
          ) : (
            <form
              className="flex flex-col gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const r = run((s) => E.requestManual(s, ses.id, reason));
                setManualMsg(
                  r.ok
                    ? "요청을 보냈어요. 운영진이 확인하면 알림으로 알려드려요."
                    : r.message,
                );
              }}
            >
              <label
                htmlFor="manual-reason"
                className="text-label font-semibold text-gray-700"
              >
                수동 확인 요청 사유
              </label>
              <Textarea
                id="manual-reason"
                maxLength={300}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="예: 지하 타석이라 위치가 잡히지 않아요"
              />
              {manualMsg && (
                <p className="text-label text-gray-700">{manualMsg}</p>
              )}
              <Button type="submit" variant="secondary">
                요청 보내기
              </Button>
              <p className="text-caption text-gray-500">
                수동 인증은 리포트에서 자동 인증과 구분돼 표시돼요.
              </p>
            </form>
          )}
        </section>
      )}
    </div>
  );
}

function SessionHeader({ ses }: { ses: DSession }) {
  return (
    <section className="bg-white px-5 py-4">
      <p className="text-caption font-semibold text-brand-700">
        {clubById(ses.clubId)?.name}
      </p>
      <h2 className="text-heading font-bold text-gray-900">{ses.title}</h2>
      <p className="mt-0.5 text-label text-gray-600">
        {ses.placeName ?? "활동 장소"} · 반경 {ses.radiusM}m ·{" "}
        {formatTime(ses.closesAt)}까지
      </p>
      {ses.anchorOnFirstCheckin && (
        <p className="mt-2 rounded-md bg-warning-50 px-3 py-2 text-caption text-warning-600">
          체험 세션이라 활동 장소 좌표가 없어요. 처음 측정한 위치를 활동 장소로
          정해요. 실제 세션은 운영진이 장소를 정해요.
        </p>
      )}
    </section>
  );
}

function Steps({ phase }: { phase: Phase }) {
  const idx =
    phase.k === "intro"
      ? 0
      : phase.k === "scan" || phase.k === "camera_error" || phase.k === "shake"
        ? 1
        : phase.k === "locating" || phase.k === "geo_error"
          ? 2
          : 3;
  const steps = [
    "시작",
    phase.k === "shake" ? "흔들기" : "QR·흔들기",
    "위치 확인",
    "결과",
  ];
  return (
    <ol className="flex items-center gap-2 text-caption" aria-label="인증 단계">
      {steps.map((s, i) => (
        <li
          key={s}
          className={cn(
            "flex items-center gap-1.5",
            i <= idx ? "font-semibold text-gray-900" : "text-gray-400",
          )}
        >
          <span
            className={cn(
              "flex size-5 items-center justify-center rounded-full text-[11px]",
              i <= idx
                ? "bg-brand-600 text-white"
                : "bg-gray-150 text-gray-500",
            )}
          >
            {i + 1}
          </span>
          {s}
          {i < steps.length - 1 && (
            <span className="mx-0.5 h-px w-3 bg-gray-200" aria-hidden />
          )}
        </li>
      ))}
    </ol>
  );
}

function Notice({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-5 rounded-md bg-warning-50 px-4 py-4">
      <p className="flex items-center gap-1.5 text-body font-semibold text-warning-600">
        <TriangleAlert className="size-4" aria-hidden />
        {title}
      </p>
      <p className="mt-1 text-label text-gray-700">{body}</p>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function ResultView({
  phase,
  onRemeasure,
  onRescan,
  onManual,
}: {
  phase: Extract<Phase, { k: "result" }>;
  onRemeasure: () => void;
  onRescan: () => void;
  onManual: () => void;
}) {
  const r = BUMP_RESULT[phase.code];
  if (phase.code === "success") {
    if (phase.success) return <BumpSuccess info={phase.success} />;
    return (
      <div className="mt-6 flex flex-col items-center py-2 text-center">
        <p className="text-heading font-bold text-gray-900">{r.title}</p>
        <p className="mt-1 text-label text-gray-600">{r.body}</p>
        <Button asChild className="mt-5">
          <Link href="/bump">내 Bump 기록 보기</Link>
        </Button>
      </div>
    );
  }
  return (
    <Notice
      title={r.title}
      body={`${r.body}${phase.distanceM != null ? ` (활동 장소에서 약 ${formatDistance(phase.distanceM)}` : ""}${phase.distanceM != null && phase.accuracyM ? `, 정확도 ±${Math.round(phase.accuracyM)}m)` : phase.distanceM != null ? ")" : ""}`}
    >
      {(r.next === "remeasure" || phase.code === "uncertain") && (
        <Button variant="outline" onClick={onRemeasure}>
          위치 다시 측정
        </Button>
      )}
      {r.next === "rescan" && (
        <Button variant="outline" onClick={onRescan}>
          QR 다시 스캔
        </Button>
      )}
      {(r.next === "manual" || r.next === "remeasure") && (
        <Button variant="ghost" onClick={onManual}>
          수동 확인 요청
        </Button>
      )}
      {r.next === "done" && (
        <Button asChild variant="outline">
          <Link href="/bump">Bump 기록 보기</Link>
        </Button>
      )}
    </Notice>
  );
}
