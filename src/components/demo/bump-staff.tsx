"use client";

import { toast } from "@/components/ui/toast";
import { Expand, LocateFixed, Lock, Square } from "lucide-react";
import QRCode from "qrcode";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select } from "@/components/ui/input";
import { Section } from "@/components/ui/section";
import { ListSkeleton } from "@/components/ui/skeleton";
import { clubById, personName } from "@/demo/directory";
import { CLUB } from "@/lib/demo/fixtures";
import * as E from "@/demo/engine";
import { useDemo } from "@/demo/store";
import { issueToken, QR_WINDOW_MS, tokenUrl } from "@/demo/token";
import type { DemoState, DSession } from "@/demo/types";
import { actorId } from "@/demo/viewer";
import {
  GEOLOCATION_FAILURE,
  type GeolocationFailure,
} from "@/lib/domain/bump";
import { formatDistance } from "@/lib/domain/geo";
import { cn, formatDate, formatTime } from "@/lib/utils";
import { SwitchRoleButton } from "./partnership-detail";
import { measurePosition } from "./use-geolocation";

// ---------------------------------------------------------------------------
// 세션 생성
// ---------------------------------------------------------------------------
export function DemoCreateSession() {
  const { state } = useDemo();
  if (!state) return <ListSkeleton rows={6} />;
  if (state.role.kind !== "club") {
    return (
      <div className="bg-white px-5 py-8 text-center">
        <p className="text-body text-gray-800">
          Bump 세션은 동아리 운영진이 열어요.
        </p>
        <div className="mt-4 flex justify-center">
          <SwitchRoleButton
            ctx={{ kind: "club", clubId: CLUB.fairway }}
            label="페어웨이 운영진으로 바꾸기"
          />
        </div>
      </div>
    );
  }
  return <CreateForm s={state} clubId={state.role.clubId} />;
}

function CreateForm({ s, clubId }: { s: DemoState; clubId: string }) {
  const { run } = useDemo();
  const router = useRouter();
  const linkable = s.partnerships.filter(
    (p) =>
      p.clubId === clubId && ["confirmed", "in_progress"].includes(p.status),
  );
  const [title, setTitle] = useState("정기 활동");
  const [place, setPlace] = useState("");
  const [loc, setLoc] = useState<{
    lat: number;
    lng: number;
    acc: number | null;
  } | null>(null);
  const [locMsg, setLocMsg] = useState<string | null>(null);
  const [radius, setRadius] = useState(100);
  const [maxAcc, setMaxAcc] = useState(100);
  const [hours, setHours] = useState(2);
  const [expected, setExpected] = useState("");
  const [partnershipId, setPartnershipId] = useState(linkable[0]?.id ?? "");
  const [startNow, setStartNow] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const useCurrent = async () => {
    setBusy(true);
    setLocMsg(null);
    try {
      const p = await measurePosition();
      setLoc({ lat: p.lat, lng: p.lng, acc: p.accuracyM });
    } catch (code) {
      setLocMsg(GEOLOCATION_FAILURE[code as GeolocationFailure].title);
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loc) return setError("활동 장소 위치를 정해주세요.");
    const opens = new Date();
    const closes = new Date(opens.getTime() + hours * 3600000);
    let id = "";
    const r = run((st) => {
      const c = E.createSession(st, {
        title,
        placeName: place.trim() || null,
        lat: loc.lat,
        lng: loc.lng,
        radiusM: radius,
        maxAccuracyM: maxAcc,
        opensAt: opens.toISOString(),
        closesAt: closes.toISOString(),
        expected: expected ? Math.max(1, Number(expected)) : null,
        partnershipId: partnershipId || null,
      });
      id = c.id;
      return startNow ? E.startSession(c.state, c.id) : c.state;
    });
    if (!r.ok) setError(r.message);
    else {
      toast("Bump 세션을 만들었어요");
      router.push(`/bump/sessions/${id}`);
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-2">
      <section className="flex flex-col gap-4 bg-white px-5 py-5">
        <Field label="활동명" htmlFor="s-title">
          <Input
            id="s-title"
            required
            maxLength={60}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Field>
        <Field label="활동 장소 이름" htmlFor="s-place" optional>
          <Input
            id="s-place"
            maxLength={80}
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            placeholder="예: 스윙랩 안암점"
          />
        </Field>
        <div>
          <p className="text-label font-semibold text-gray-700">
            인증 기준 위치
          </p>
          <p className="text-caption text-gray-500">
            지금 활동 장소에 있다면 현재 위치로 정하세요. 세션을 시작하면 바꿀
            수 없어요.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant={loc ? "outline" : "secondary"}
              onClick={useCurrent}
              disabled={busy}
            >
              <LocateFixed aria-hidden />
              {busy ? "측정 중…" : loc ? "다시 측정" : "현재 위치로 설정"}
            </Button>
            {loc && (
              <span className="text-label text-success-600">
                설정됨{loc.acc ? ` · 정확도 ±${Math.round(loc.acc)}m` : ""}
              </span>
            )}
          </div>
          {locMsg && (
            <p className="mt-1 text-label text-danger-600">{locMsg}</p>
          )}
          <details className="mt-2 text-label text-gray-600">
            <summary className="cursor-pointer">좌표 직접 입력</summary>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Input
                aria-label="위도"
                type="number"
                step="0.000001"
                placeholder="위도 37.5864"
                onChange={(e) =>
                  setLoc((l) => ({
                    lat: Number(e.target.value),
                    lng: l?.lng ?? 127.0291,
                    acc: null,
                  }))
                }
              />
              <Input
                aria-label="경도"
                type="number"
                step="0.000001"
                placeholder="경도 127.0291"
                onChange={(e) =>
                  setLoc((l) => ({
                    lat: l?.lat ?? 37.5864,
                    lng: Number(e.target.value),
                    acc: null,
                  }))
                }
              />
            </div>
          </details>
        </div>
        <Field
          label={`인증 허용 반경: ${radius}m`}
          htmlFor="s-radius"
          hint="기본 100m. 실내·지하는 넓게, 붐비는 곳은 좁게 (30~300m)"
        >
          <input
            id="s-radius"
            type="range"
            min={30}
            max={300}
            step={10}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full accent-brand-600"
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="위치 정확도 허용치" htmlFor="s-acc">
            <Select
              id="s-acc"
              value={maxAcc}
              onChange={(e) => setMaxAcc(Number(e.target.value))}
            >
              {[50, 100, 150, 200].map((v) => (
                <option key={v} value={v}>
                  ±{v}m 이내
                </option>
              ))}
            </Select>
          </Field>
          <Field label="인증 가능 시간" htmlFor="s-hours">
            <Select
              id="s-hours"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
            >
              {[1, 2, 3, 6].map((v) => (
                <option key={v} value={v}>
                  지금부터 {v}시간
                </option>
              ))}
            </Select>
          </Field>
          <Field label="예상 참여 인원" htmlFor="s-exp" optional>
            <Input
              id="s-exp"
              type="number"
              inputMode="numeric"
              min={1}
              value={expected}
              onChange={(e) => setExpected(e.target.value)}
            />
          </Field>
          <Field label="연결할 제휴" htmlFor="s-p" optional>
            <Select
              id="s-p"
              value={partnershipId}
              onChange={(e) => setPartnershipId(e.target.value)}
            >
              <option value="">연결 안 함</option>
              {linkable.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <label className="flex items-center gap-2 text-label text-gray-700">
          <input
            type="checkbox"
            checked={startNow}
            onChange={(e) => setStartNow(e.target.checked)}
            className="size-5 accent-brand-600"
          />
          만들고 바로 시작하기
        </label>
        {partnershipId && (
          <p className="text-caption text-gray-500">
            제휴에 연결하면 인증 결과가 해당 제휴의 성과 리포트에 자동 반영돼요.
          </p>
        )}
      </section>
      <div className="sticky bottom-[calc(var(--bottom-nav-height)+env(safe-area-inset-bottom))] border-t border-gray-150 bg-white px-5 py-3 lg:bottom-0">
        {error && <p className="mb-2 text-label text-danger-600">{error}</p>}
        <Button type="submit" size="lg" block>
          세션 열기
        </Button>
      </div>
    </form>
  );
}

// ---------------------------------------------------------------------------
// 세션 관리 (QR 표시)
// ---------------------------------------------------------------------------
export function DemoSessionManage({ id }: { id: string }) {
  const { state } = useDemo();
  if (!state) return <ListSkeleton rows={6} />;
  const ses = state.sessions.find((x) => x.id === id);
  if (!ses) return <EmptyState title="세션을 찾을 수 없어요" />;
  if (state.role.kind !== "club" || state.role.clubId !== ses.clubId) {
    return (
      <div className="bg-white px-5 py-8 text-center">
        <p className="text-body text-gray-800">
          세션 관리는 {clubById(ses.clubId)?.name} 운영진만 할 수 있어요.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <SwitchRoleButton
            ctx={{ kind: "club", clubId: ses.clubId }}
            label={`${clubById(ses.clubId)?.name} 운영진으로`}
          />
          {E.isSessionOpen(ses) && (
            <Button asChild variant="secondary" size="sm">
              <Link href={`/bump/check/${ses.id}`}>부원으로 Bump 하기</Link>
            </Button>
          )}
        </div>
      </div>
    );
  }
  return <Manage s={state} ses={ses} />;
}

function Manage({ s, ses }: { s: DemoState; ses: DSession }) {
  const { run } = useDemo();
  const [error, setError] = useState<string | null>(null);
  const open = E.isSessionOpen(ses);
  const checkins = s.checkins
    .filter((c) => c.sessionId === ses.id)
    .sort((a, b) => b.at.localeCompare(a.at));
  const requests = s.manualRequests.filter((r) => r.sessionId === ses.id);
  const act = (fn: (st: DemoState) => DemoState) => {
    const r = run(fn);
    setError(r.ok ? null : r.message);
  };

  return (
    <div className="flex flex-col gap-2">
      <section className="bg-white px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-heading font-bold text-gray-900">
              {ses.title}
            </h2>
            <p className="mt-0.5 text-label text-gray-600">
              {ses.placeName ?? "활동 장소"} · {formatDate(ses.opensAt)}{" "}
              {formatTime(ses.opensAt)}~{formatTime(ses.closesAt)}
            </p>
          </div>
          {open ? (
            <Badge tone="brand">진행 중</Badge>
          ) : ses.status === "scheduled" ? (
            <Badge>시작 전</Badge>
          ) : (
            <Badge tone="outline">종료</Badge>
          )}
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-caption text-gray-500">
          <Lock className="size-3.5" aria-hidden />
          반경 {ses.radiusM}m · 정확도 ±{ses.maxAccuracyM}m 이내{" "}
          {ses.status !== "scheduled"
            ? "· 시작 후 기준 위치·반경 변경 불가"
            : ""}
        </p>
        <div className="mt-3 flex gap-2">
          {ses.status === "scheduled" && (
            <Button onClick={() => act((st) => E.startSession(st, ses.id))}>
              세션 시작
            </Button>
          )}
          {(ses.status === "active" || ses.status === "scheduled") && (
            <Button
              variant="outline"
              onClick={() =>
                window.confirm(
                  "세션을 종료할까요? 종료 후에는 인증할 수 없어요.",
                ) && act((st) => E.endSession(st, ses.id))
              }
            >
              <Square aria-hidden />
              세션 종료
            </Button>
          )}
        </div>
        {error && <p className="mt-2 text-label text-danger-600">{error}</p>}
        {ses.status !== "ended" && ses.status !== "cancelled" && (
          <label className="mt-4 flex items-start gap-3 rounded-md bg-gray-50 px-3 py-3">
            <input
              type="checkbox"
              className="mt-0.5 size-5 accent-brand-600"
              checked={ses.allowShake !== false}
              onChange={(e) => {
                const allow = e.target.checked;
                act((st) => E.setAllowShake(st, ses.id, allow));
                toast(
                  allow
                    ? "흔들어서 Bump를 허용했어요"
                    : "이 활동은 QR로만 Bump 해요",
                );
              }}
            />
            <span>
              <span className="block text-label font-semibold text-gray-900">
                흔들어서 Bump 허용
              </span>
              <span className="block text-caption text-gray-500">
                켜 두면 부원들이 현장에서 폰만 흔들어도 Bump 돼요. 업체에 낼
                기록을 더 엄격하게 모으고 싶을 때만 꺼서 QR로 받으세요.
              </span>
            </span>
          </label>
        )}
      </section>

      {open && ses.lat !== null && <QrPanel ses={ses} />}
      {open && ses.lat === null && (
        <section className="bg-white px-5 py-4 text-label text-gray-600">
          체험 세션은 QR 대신 부원 화면의 체험용 확인으로 진행해요.
        </section>
      )}

      <Section
        title={`참여 인증 ${checkins.length}${ses.expected ? ` / ${ses.expected}` : ""}명`}
        description={`QR ${checkins.filter((c) => c.method === "qr_gps").length} · 흔들기 ${checkins.filter((c) => c.method === "shake_gps").length} · 수동 ${checkins.filter((c) => c.method === "manual").length}`}
        flush
      >
        {checkins.length === 0 ? (
          <EmptyState title="아직 인증한 부원이 없어요" className="py-6" />
        ) : (
          <ul className="divide-y divide-gray-100">
            {checkins.map((c) => (
              <li
                key={c.id}
                className="flex items-center justify-between px-5 py-2.5 text-label"
              >
                <span className="font-medium text-gray-900">
                  {personName(c.userId)}
                </span>
                <span className="text-gray-500">
                  {formatTime(c.at)} ·{" "}
                  {c.method === "manual"
                    ? "수동 승인"
                    : `${c.method === "shake_gps" ? "흔들기" : "QR"}+위치${c.distanceM != null ? ` ${formatDistance(c.distanceM)}` : ""}`}
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="px-5 pt-2 text-caption text-gray-500">
          체험 모드는 서버가 없어서, 다른 휴대폰의 인증 결과는 이 화면에 모이지
          않아요. 실서비스에서는 실시간으로 집계돼요.
        </p>
      </Section>

      <Section
        title="수동 확인 요청"
        description="실내·지하 등으로 자동 인증이 어려운 부원"
        flush
      >
        {requests.length === 0 ? (
          <p className="px-5 pb-1 text-label text-gray-500">요청이 없어요.</p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {requests.map((r) => (
              <li key={r.id} className="px-5 py-3">
                <div className="flex items-center justify-between">
                  <p className="text-label font-semibold text-gray-900">
                    {personName(r.userId)}
                  </p>
                  {r.status !== "pending" && (
                    <Badge
                      tone={r.status === "approved" ? "success" : "outline"}
                    >
                      {r.status === "approved" ? "승인" : "거절"}
                    </Badge>
                  )}
                </div>
                <p className="mt-0.5 text-label text-gray-600">
                  사유: {r.reason}
                </p>
                {r.status === "pending" && (
                  <div className="mt-2 flex gap-2">
                    <Button
                      size="sm"
                      onClick={() =>
                        act((st) =>
                          E.decideManual(
                            st,
                            r.id,
                            true,
                            "현장 확인",
                            actorId(st),
                          ),
                        )
                      }
                    >
                      승인
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        act((st) =>
                          E.decideManual(st, r.id, false, null, actorId(st)),
                        )
                      }
                    >
                      거절
                    </Button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </Section>
    </div>
  );
}

function QrPanel({ ses }: { ses: DSession }) {
  const [src, setSrc] = useState<string | null>(null);
  const [link, setLink] = useState<string | null>(null);
  const [expiresAt, setExpiresAt] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timer: number | undefined;
    let alive = true;
    const refresh = async () => {
      const { token, expiresAt: exp } = await issueToken(ses);
      const url = tokenUrl(window.location.origin, token);
      const data = await QRCode.toDataURL(url, {
        errorCorrectionLevel: "L",
        margin: 1,
        width: 640,
        color: { dark: "#151b23", light: "#ffffff" },
      });
      if (!alive) return;
      setSrc(data);
      setLink(url);
      setExpiresAt(exp);
      timer = window.setTimeout(refresh, Math.max(500, exp - Date.now() + 50));
    };
    void refresh();
    const tick = window.setInterval(() => setNow(Date.now()), 250);
    return () => {
      alive = false;
      if (timer) window.clearTimeout(timer);
      window.clearInterval(tick);
    };
  }, [ses]);

  const left = Math.max(0, expiresAt - now);
  return (
    <section
      ref={box}
      className="flex flex-col items-center bg-white px-5 py-5 [&:fullscreen]:justify-center [&:fullscreen]:bg-white"
    >
      <p className="text-label font-semibold text-gray-900">
        부원은 이 QR을 휴대폰으로 스캔해요
      </p>
      <div className="relative mt-3 w-full max-w-[18rem] [:fullscreen_&]:max-w-[70vmin]">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element -- 생성된 QR data URL
          <img
            src={src}
            data-token-url={link ?? undefined}
            alt="15초마다 바뀌는 Bump 인증 QR"
            className="aspect-square w-full rounded-md border border-gray-200"
          />
        ) : (
          <div className="aspect-square w-full animate-pulse rounded-md bg-gray-100" />
        )}
      </div>
      <div
        className="mt-3 h-1.5 w-full max-w-[18rem] overflow-hidden rounded-full bg-gray-150"
        aria-hidden
      >
        <div
          className="h-full bg-brand-600 transition-[width] duration-200"
          style={{ width: `${(left / QR_WINDOW_MS) * 100}%` }}
        />
      </div>
      <p className="mt-1.5 text-caption text-gray-500 tabular">
        {Math.ceil(left / 1000)}초 후 새 QR · 캡처해서 공유하면 만료돼요
      </p>
      <Button
        variant="outline"
        size="sm"
        className={cn("mt-3")}
        onClick={() =>
          document.fullscreenElement
            ? document.exitFullscreen()
            : box.current?.requestFullscreen?.()
        }
      >
        <Expand aria-hidden />
        전체 화면으로 띄우기
      </Button>
    </section>
  );
}
