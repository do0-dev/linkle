"use client";

import { toast } from "@/components/ui/toast";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { ListSkeleton } from "@/components/ui/skeleton";
import {
  allCampaigns,
  BUSINESSES,
  businessById,
  CLUBS,
  clubById,
} from "@/demo/directory";
import { propose } from "@/demo/engine";
import { useDemo } from "@/demo/store";
import type { TermsInput } from "@/demo/types";
import {
  formatKrw,
  PARTNERSHIP_TYPE_LABEL,
  type PartnershipType,
} from "@/lib/domain/labels";
import { EMPTY_TERMS, TermsFields } from "./terms";

export function DemoProposalForm() {
  const { state } = useDemo();
  // 기기 저장소를 읽은 뒤에 폼 초기값(캠페인 조건 등)을 정한다
  if (!state) return <ListSkeleton rows={6} />;
  return <ProposalFormInner />;
}

function ProposalFormInner() {
  const { state, run } = useDemo();
  const router = useRouter();
  const sp = useSearchParams();
  const campaignId = sp.get("campaign");
  const campaign = useMemo(
    () =>
      state && campaignId
        ? (allCampaigns(state.campaigns).find((c) => c.id === campaignId) ??
          null)
        : null,
    [state, campaignId],
  );

  const role = state?.role;
  const initialClub =
    sp.get("club") ?? (role?.kind === "club" ? role.clubId : CLUBS[0].id);
  const initialBiz =
    campaign?.businessId ??
    sp.get("business") ??
    (role?.kind === "business" ? role.businessId : BUSINESSES[0].id);

  const [clubId, setClubId] = useState(initialClub);
  const [businessId, setBusinessId] = useState(initialBiz);
  const [type, setType] = useState<PartnershipType>(
    campaign?.type ?? "product_sponsorship",
  );
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [terms, setTerms] = useState<TermsInput>(() =>
    campaign
      ? {
          ...EMPTY_TERMS,
          sponsoredItems: campaign.offerItems,
          quantity: campaign.quantity,
          valueKrw: campaign.offerValueKrw,
          targetParticipants: campaign.targetParticipants,
          snsPosts: campaign.snsPostsRequired,
          productPhotos: campaign.productPhotosRequired,
          activityDate: campaign.activityStart,
          submissionDeadline: campaign.activityEnd,
        }
      : EMPTY_TERMS,
  );
  const [error, setError] = useState<string | null>(null);

  if (!state || !role) return <ListSkeleton rows={6} />;
  if (role.kind === "member") {
    return (
      <p className="bg-white px-5 py-10 text-center text-label text-gray-600">
        제휴 제안은 동아리 운영진 또는 업체 역할에서 할 수 있어요. 위의 역할
        버튼으로 바꿔보세요.
      </p>
    );
  }
  const side = role.kind;
  const club = clubById(side === "club" ? role.clubId : clubId);
  const biz = businessById(side === "business" ? role.businessId : businessId);
  const defaultTitle =
    club && biz
      ? `${club.name} × ${biz.name}${campaign ? ` · ${campaign.title.slice(0, 16)}` : ""}`
      : "";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = {
      clubId: side === "club" ? role.clubId : clubId,
      businessId: side === "business" ? role.businessId : businessId,
      campaignId: campaign?.id ?? null,
      type: campaign?.type ?? type,
      title: (title || defaultTitle).slice(0, 60),
      message: message.trim() || null,
      terms,
    };
    let newId: string | null = null;
    const r = run((s) => {
      const next = propose(s, input, campaign);
      newId = next.partnerships[0].id;
      return next;
    });
    if (!r.ok) setError(r.message);
    else {
      toast("제휴 제안을 보냈어요. 상대가 답하면 알림으로 알려드려요");
      router.push(`/partnerships/${newId}`);
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-2">
      <section className="bg-white px-5 py-5">
        <p className="text-caption font-semibold text-brand-700">
          {side === "club"
            ? `${club?.name} 운영진으로 제안`
            : `${biz?.name}(업체)로 제안`}
        </p>
        {campaign ? (
          <div className="mt-2 rounded-md bg-gray-50 px-4 py-3">
            <div className="flex items-center gap-1.5">
              <Badge
                tone={
                  campaign.type === "venue_partnership" ? "success" : "brand"
                }
              >
                {PARTNERSHIP_TYPE_LABEL[campaign.type]}
              </Badge>
              <span className="text-caption text-gray-500">
                {biz?.name} 캠페인
              </span>
            </div>
            <p className="mt-1 text-body font-semibold text-gray-900">
              {campaign.title}
            </p>
            <p className="text-label text-gray-600">
              {campaign.offerItems}
              {campaign.offerValueKrw
                ? ` · ${formatKrw(campaign.offerValueKrw)} 상당`
                : ""}
            </p>
          </div>
        ) : (
          <div className="mt-3 flex flex-col gap-4">
            {side === "club" ? (
              <Field label="제안할 업체" htmlFor="p-biz">
                <Select
                  id="p-biz"
                  value={businessId}
                  onChange={(e) => setBusinessId(e.target.value)}
                >
                  {BUSINESSES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </Select>
              </Field>
            ) : (
              <Field label="제안할 동아리" htmlFor="p-club">
                <Select
                  id="p-club"
                  value={clubId}
                  onChange={(e) => setClubId(e.target.value)}
                >
                  {CLUBS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
              </Field>
            )}
            <fieldset>
              <legend className="text-label font-semibold text-gray-700">
                제휴 유형
              </legend>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {(["product_sponsorship", "venue_partnership"] as const).map(
                  (t) => (
                    <label
                      key={t}
                      className={`flex h-11 cursor-pointer items-center justify-center rounded-md border text-label font-semibold ${type === t ? "border-brand-600 bg-brand-50 text-brand-700" : "border-gray-200 text-gray-700"}`}
                    >
                      <input
                        type="radio"
                        name="type"
                        className="sr-only"
                        checked={type === t}
                        onChange={() => setType(t)}
                      />
                      {PARTNERSHIP_TYPE_LABEL[t]}
                    </label>
                  ),
                )}
              </div>
            </fieldset>
          </div>
        )}
        <div className="mt-4 flex flex-col gap-4">
          <Field
            label="제휴 제목"
            htmlFor="p-title"
            hint="비워두면 자동으로 정해져요"
          >
            <Input
              id="p-title"
              maxLength={60}
              value={title}
              placeholder={defaultTitle}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Field>
          <Field label="제안 메시지" htmlFor="p-msg" optional>
            <Textarea
              id="p-msg"
              maxLength={1000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="활동 계획, 예상 참여 인원, 홍보 방식 등을 적어주세요."
            />
          </Field>
        </div>
      </section>

      <section className="bg-white px-5 py-5">
        <h2 className="text-title font-bold text-gray-900">제휴 조건</h2>
        <p className="mb-4 mt-0.5 text-label text-gray-500">
          표준 조건 템플릿이에요. 상대가 수락하면 확정되고, 이후 변경은 상대의
          재승인이 필요해요.
        </p>
        <TermsFields value={terms} onChange={setTerms} />
      </section>

      <div className="sticky bottom-[calc(var(--bottom-nav-height)+env(safe-area-inset-bottom))] border-t border-gray-150 bg-white px-5 py-3 lg:bottom-0">
        {error && (
          <p role="alert" className="mb-2 text-label text-danger-600">
            {error}
          </p>
        )}
        <Button type="submit" size="lg" block>
          제안 보내기
        </Button>
      </div>
    </form>
  );
}
