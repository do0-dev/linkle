"use client";

import { ImagePlus, Link2, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import * as E from "@/demo/engine";
import { useDemo } from "@/demo/store";
import type { DemoState, DEvidence, DPartnership } from "@/demo/types";

export const EVIDENCE_LABEL: Record<DEvidence["type"], string> = {
  product_photo: "제품 사용 사진",
  group_photo: "단체 활동 사진",
  sns_post: "SNS 홍보 게시물",
};

/** 사진을 기기 저장 용량에 맞게 줄인다 (긴 변 900px, JPEG) */
export async function shrinkImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("NOT_IMAGE");
  if (file.size > 15 * 1024 * 1024) throw new Error("TOO_LARGE");
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 900 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.72);
}

export function ReportEditor({ s, p }: { s: DemoState; p: DPartnership }) {
  const { run } = useDemo();
  const report = s.reports.find((r) => r.partnershipId === p.id);
  const [summary, setSummary] = useState(report?.summary ?? "");
  const [reach, setReach] = useState(report?.selfReach?.toString() ?? "");
  const [note, setNote] = useState(report?.selfNote ?? "");
  const [evType, setEvType] = useState<DEvidence["type"]>("sns_post");
  const [url, setUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const evidence = s.evidence.filter((e) => e.partnershipId === p.id);

  const save = () =>
    run((st) =>
      E.saveReport(st, p.id, {
        summary,
        selfReach: reach.trim() ? Math.max(0, Math.floor(Number(reach))) : null,
        selfNote: note.trim() || null,
      }),
    );

  const addLink = () => {
    const r = run((st) =>
      E.addEvidence(st, p.id, {
        type: "sns_post",
        url: url.trim(),
        image: null,
        caption: caption.trim() || null,
      }),
    );
    if (r.ok) {
      setUrl("");
      setCaption("");
      setMsg(null);
    } else
      setMsg({
        ok: false,
        text: "https:// 로 시작하는 게시물 주소를 넣어주세요.",
      });
  };

  const addPhoto = async (file: File | undefined) => {
    if (!file) return;
    try {
      const image = await shrinkImage(file);
      const r = run((st) =>
        E.addEvidence(st, p.id, {
          type: evType === "sns_post" ? "group_photo" : evType,
          url: null,
          image,
          caption: caption.trim() || null,
        }),
      );
      if (!r.ok) setMsg({ ok: false, text: r.message });
      else setCaption("");
    } catch {
      setMsg({
        ok: false,
        text: "사진을 불러오지 못했어요. 15MB 이하 이미지 파일을 골라주세요.",
      });
    }
  };

  return (
    <section id="report-editor" className="scroll-mt-16 bg-white px-5 py-5">
      <h2 className="text-title font-bold text-gray-900">성과 리포트 작성</h2>
      <p className="mt-0.5 text-label text-gray-500">
        참여 인원은 Bump 기록으로 자동 집계돼요. 여기서는 설명과 증빙을 더해요.
      </p>
      {s.reports.find((r) => r.partnershipId === p.id)?.feedback &&
        p.status === "revision_requested" && (
          <p className="mt-3 rounded-md bg-warning-50 px-3 py-2 text-label text-warning-600">
            업체 수정 요청:{" "}
            {s.reports.find((r) => r.partnershipId === p.id)?.feedback}
          </p>
        )}

      <div className="mt-4 flex flex-col gap-4">
        <Field
          label="활동 결과 설명"
          htmlFor="r-summary"
          hint="10자 이상. 언제, 몇 명이, 무엇을 했는지 적어주세요."
        >
          <Textarea
            id="r-summary"
            rows={5}
            maxLength={3000}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="예: 12월 2회 정기 라운딩에서 클리닉을 진행했고, 신입 부원 8명이 처음 필드 연습을 했어요."
          />
        </Field>
        <div className="rounded-md border border-dashed border-gray-300 px-4 py-3">
          <p className="text-label font-semibold text-gray-700">
            직접 입력 수치 (검증되지 않음)
          </p>
          <p className="text-caption text-gray-500">
            SNS 노출 수처럼 링클이 확인할 수 없는 값은 리포트에 ‘직접 입력’으로
            구분해 표시돼요.
          </p>
          <div className="mt-3 grid grid-cols-[1fr_2fr] gap-3">
            <Field label="노출·도달 수" htmlFor="r-reach" optional>
              <Input
                id="r-reach"
                type="number"
                inputMode="numeric"
                min={0}
                value={reach}
                onChange={(e) => setReach(e.target.value)}
              />
            </Field>
            <Field label="출처" htmlFor="r-note" optional>
              <Input
                id="r-note"
                maxLength={200}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="예: 인스타그램 인사이트 캡처 기준"
              />
            </Field>
          </div>
        </div>

        <div>
          <p className="text-label font-semibold text-gray-700">증빙</p>
          {evidence.length > 0 && (
            <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {evidence.map((e) => (
                <li
                  key={e.id}
                  className="relative overflow-hidden rounded-md border border-gray-200"
                >
                  {e.image ? (
                    // eslint-disable-next-line @next/next/no-img-element -- 기기 내 data URL
                    <img
                      src={e.image}
                      alt={e.caption ?? EVIDENCE_LABEL[e.type]}
                      className="aspect-square w-full object-cover"
                    />
                  ) : (
                    <a
                      href={e.url!}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="flex aspect-square flex-col items-center justify-center gap-1 bg-gray-50 p-2 text-center text-caption text-brand-700"
                    >
                      <Link2 className="size-5" aria-hidden />
                      <span className="line-clamp-2 break-all">{e.url}</span>
                    </a>
                  )}
                  <p className="truncate px-2 py-1 text-[11px] text-gray-600">
                    {EVIDENCE_LABEL[e.type]}
                  </p>
                  <button
                    type="button"
                    aria-label="증빙 삭제"
                    onClick={() => run((st) => E.removeEvidence(st, e.id))}
                    className="absolute right-1 top-1 flex size-7 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-sm"
                  >
                    <Trash2 className="size-3.5" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-3 flex flex-col gap-3 rounded-md bg-gray-50 p-3">
            <div className="grid grid-cols-2 gap-2">
              <Select
                aria-label="증빙 종류"
                value={evType}
                onChange={(e) => setEvType(e.target.value as DEvidence["type"])}
                className="h-11 bg-white"
              >
                <option value="sns_post">SNS 게시물 링크</option>
                <option value="product_photo">제품 사용 사진</option>
                <option value="group_photo">단체 활동 사진</option>
              </Select>
              <Input
                aria-label="설명"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                maxLength={100}
                placeholder="설명 (선택)"
                className="h-11"
              />
            </div>
            {evType === "sns_post" ? (
              <div className="flex gap-2">
                <Input
                  aria-label="게시물 주소"
                  type="url"
                  inputMode="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://instagram.com/p/…"
                  className="h-11"
                />
                <Button
                  type="button"
                  variant="secondary"
                  onClick={addLink}
                  disabled={!url.trim()}
                >
                  추가
                </Button>
              </div>
            ) : (
              <label className="flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-gray-200 bg-white text-label font-semibold text-gray-800 hover:bg-gray-50">
                <ImagePlus className="size-4" aria-hidden />
                사진 선택
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => addPhoto(e.target.files?.[0])}
                />
              </label>
            )}
          </div>
        </div>

        {msg && (
          <p
            role="status"
            className={
              msg.ok
                ? "text-label text-success-600"
                : "text-label text-danger-600"
            }
          >
            {msg.text}
          </p>
        )}
        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => {
              const r = save();
              setMsg(
                r.ok
                  ? { ok: true, text: "임시 저장했어요." }
                  : { ok: false, text: r.message },
              );
            }}
          >
            임시 저장
          </Button>
          <Button
            type="button"
            size="lg"
            onClick={() => {
              const r1 = save();
              if (!r1.ok) return setMsg({ ok: false, text: r1.message });
              const r2 = run((st) => E.submitReport(st, p.id));
              setMsg(
                r2.ok
                  ? {
                      ok: true,
                      text: "리포트를 제출했어요. 업체 역할로 바꿔 검토해 보세요.",
                    }
                  : { ok: false, text: r2.message },
              );
            }}
          >
            제출하기
          </Button>
        </div>
      </div>
    </section>
  );
}
