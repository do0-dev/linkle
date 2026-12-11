"use client";

import { Field, Input, Textarea } from "@/components/ui/input";
import { formatKrw } from "@/lib/domain/labels";
import { cn, formatDate } from "@/lib/utils";
import type { DTerms, TermsInput } from "@/demo/types";

export const EMPTY_TERMS: TermsInput = {
  sponsoredItems: "",
  quantity: null,
  valueKrw: null,
  activityDate: null,
  targetParticipants: null,
  snsPosts: 0,
  productPhotos: 0,
  otherConditions: null,
  submissionDeadline: null,
  note: null,
};

type Key = keyof TermsInput;

export const TERM_ROWS: {
  key: Key;
  label: string;
  fmt: (t: TermsInput) => string | null;
}[] = [
  {
    key: "sponsoredItems",
    label: "협찬 품목·서비스",
    fmt: (t) => t.sponsoredItems,
  },
  {
    key: "quantity",
    label: "제공 수량",
    fmt: (t) =>
      t.quantity == null ? null : `${t.quantity.toLocaleString("ko-KR")}개`,
  },
  {
    key: "valueKrw",
    label: "금액·제품 가치",
    fmt: (t) => formatKrw(t.valueKrw),
  },
  {
    key: "activityDate",
    label: "활동 예정일",
    fmt: (t) => (t.activityDate ? formatDate(t.activityDate) : null),
  },
  {
    key: "targetParticipants",
    label: "목표 참여 인원",
    fmt: (t) =>
      t.targetParticipants == null ? null : `${t.targetParticipants}명`,
  },
  {
    key: "snsPosts",
    label: "SNS 홍보 게시물",
    fmt: (t) => (t.snsPosts ? `${t.snsPosts}건` : "없음"),
  },
  {
    key: "productPhotos",
    label: "제품 사용 사진",
    fmt: (t) => (t.productPhotos ? `${t.productPhotos}장` : "없음"),
  },
  {
    key: "otherConditions",
    label: "기타 홍보 조건",
    fmt: (t) => t.otherConditions,
  },
  {
    key: "submissionDeadline",
    label: "증빙 제출 기한",
    fmt: (t) =>
      t.submissionDeadline ? formatDate(t.submissionDeadline) : null,
  },
];

export function TermsView({
  terms,
  compare,
  className,
}: {
  terms: TermsInput;
  compare?: TermsInput | null;
  className?: string;
}) {
  return (
    <dl className={cn("divide-y divide-gray-100", className)}>
      {TERM_ROWS.map((row) => {
        const v = row.fmt(terms);
        const changed = compare ? row.fmt(compare) !== v : false;
        if (!v && !changed) return null;
        return (
          <div key={row.key} className="flex gap-4 py-2.5">
            <dt className="w-28 shrink-0 text-label text-gray-500">
              {row.label}
            </dt>
            <dd className="min-w-0 flex-1 text-label font-medium text-gray-900">
              {v ?? "–"}
              {changed && (
                <span className="ml-1.5 inline-flex flex-wrap items-center gap-1 align-middle">
                  <span className="rounded-sm bg-warning-50 px-1 text-[11px] font-semibold text-warning-600">
                    변경
                  </span>
                  <span className="text-caption font-normal text-gray-400 line-through">
                    {compare ? (row.fmt(compare) ?? "–") : ""}
                  </span>
                </span>
              )}
            </dd>
          </div>
        );
      })}
      {terms.note && (
        <div className="py-2.5">
          <dt className="text-label text-gray-500">메모</dt>
          <dd className="mt-0.5 text-label text-gray-800">{terms.note}</dd>
        </div>
      )}
    </dl>
  );
}

export function termsOf(t: DTerms): TermsInput {
  const {
    sponsoredItems,
    quantity,
    valueKrw,
    activityDate,
    targetParticipants,
    snsPosts,
    productPhotos,
    otherConditions,
    submissionDeadline,
    note,
  } = t;
  return {
    sponsoredItems,
    quantity,
    valueKrw,
    activityDate,
    targetParticipants,
    snsPosts,
    productPhotos,
    otherConditions,
    submissionDeadline,
    note,
  };
}

const toNum = (v: string) =>
  v.trim() === "" ? null : Math.max(0, Math.floor(Number(v)));

/** 제휴 조건 템플릿 입력 */
export function TermsFields({
  value,
  onChange,
}: {
  value: TermsInput;
  onChange: (t: TermsInput) => void;
}) {
  const set = <K extends Key>(k: K, v: TermsInput[K]) =>
    onChange({ ...value, [k]: v });
  return (
    <div className="flex flex-col gap-4">
      <Field
        label="협찬 품목·서비스"
        htmlFor="t-items"
        hint="예: 단체 대관 40% 할인, 단백질 음료 30병"
      >
        <Input
          id="t-items"
          required
          maxLength={200}
          value={value.sponsoredItems}
          onChange={(e) => set("sponsoredItems", e.target.value)}
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="제공 수량" htmlFor="t-qty" optional>
          <Input
            id="t-qty"
            type="number"
            inputMode="numeric"
            min={0}
            value={value.quantity ?? ""}
            onChange={(e) => set("quantity", toNum(e.target.value))}
          />
        </Field>
        <Field label="금액·가치(원)" htmlFor="t-val" optional>
          <Input
            id="t-val"
            type="number"
            inputMode="numeric"
            min={0}
            step={1000}
            value={value.valueKrw ?? ""}
            onChange={(e) => set("valueKrw", toNum(e.target.value))}
          />
        </Field>
        <Field label="활동 예정일" htmlFor="t-date" optional>
          <Input
            id="t-date"
            type="date"
            value={value.activityDate ?? ""}
            onChange={(e) => set("activityDate", e.target.value || null)}
          />
        </Field>
        <Field label="목표 참여 인원" htmlFor="t-target" optional>
          <Input
            id="t-target"
            type="number"
            inputMode="numeric"
            min={1}
            value={value.targetParticipants ?? ""}
            onChange={(e) => set("targetParticipants", toNum(e.target.value))}
          />
        </Field>
        <Field label="SNS 게시물 수" htmlFor="t-sns">
          <Input
            id="t-sns"
            type="number"
            inputMode="numeric"
            min={0}
            max={50}
            value={value.snsPosts}
            onChange={(e) => set("snsPosts", toNum(e.target.value) ?? 0)}
          />
        </Field>
        <Field label="제품 사용 사진 수" htmlFor="t-photo">
          <Input
            id="t-photo"
            type="number"
            inputMode="numeric"
            min={0}
            max={50}
            value={value.productPhotos}
            onChange={(e) => set("productPhotos", toNum(e.target.value) ?? 0)}
          />
        </Field>
        <Field label="증빙 제출 기한" htmlFor="t-deadline" optional>
          <Input
            id="t-deadline"
            type="date"
            value={value.submissionDeadline ?? ""}
            onChange={(e) => set("submissionDeadline", e.target.value || null)}
          />
        </Field>
      </div>
      <Field label="기타 홍보 조건" htmlFor="t-other" optional>
        <Textarea
          id="t-other"
          maxLength={1000}
          value={value.otherConditions ?? ""}
          onChange={(e) => set("otherConditions", e.target.value || null)}
          placeholder="예: 매장 계정 태그, 단체 사진 1장 이상"
        />
      </Field>
      <Field label="상대에게 남길 메모" htmlFor="t-note" optional>
        <Input
          id="t-note"
          maxLength={500}
          value={value.note ?? ""}
          onChange={(e) => set("note", e.target.value || null)}
        />
      </Field>
    </div>
  );
}
