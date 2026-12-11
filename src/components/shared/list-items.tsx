import { BadgeCheck } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  BUSINESS_CATEGORY_LABEL,
  CLUB_CATEGORY_LABEL,
  formatKrw,
  PARTNERSHIP_TYPE_LABEL,
} from "@/lib/domain/labels";
import { cn, formatDday } from "@/lib/utils";
import type {
  BusinessListItem,
  CampaignListItem,
  ClubListItem,
} from "@/server/queries/public";
import { ClubThumb } from "./club-thumb";
import { OrgAvatar } from "./org-avatar";

export function DemoBadge() {
  return (
    <Badge tone="outline" title="가상 데모 데이터">
      데모
    </Badge>
  );
}

function Verified({ label }: { label: string }) {
  return (
    <BadgeCheck className="size-4 shrink-0 text-brand-600" aria-label={label} />
  );
}

export function ClubRow({
  club,
  trailing,
  note,
}: {
  club: ClubListItem;
  /** 링크 바깥에 겹쳐 놓는 버튼(관심 저장 등) */
  trailing?: React.ReactNode;
  /** 보조 정보 한 줄 (예: 이번 주 Bump 점수) */
  note?: React.ReactNode;
}) {
  return (
    <li className="relative">
      <Link
        href={`/clubs/${club.slug}`}
        className={cn(
          "flex gap-3 px-5 py-4 transition-colors hover:bg-gray-50 active:bg-gray-100",
          trailing && "pr-14",
        )}
      >
        <ClubThumb slug={club.slug} name={club.name} category={club.category} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="truncate text-body font-semibold text-gray-900">
              {club.name}
            </p>
            {club.verified && <Verified label="인증된 동아리" />}
            {club.isDemo && <DemoBadge />}
          </div>
          <p className="mt-0.5 line-clamp-1 text-label text-gray-600">
            {club.shortDescription}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-caption text-gray-500">
            <span>{CLUB_CATEGORY_LABEL[club.category]}</span>
            <span aria-hidden className="text-gray-300">
              ·
            </span>
            <span className="truncate">
              {club.isIntercollegiate
                ? `연합 · ${club.region}`
                : (club.schoolName ?? club.region)}
            </span>
            <span aria-hidden className="text-gray-300">
              ·
            </span>
            <span className="tabular">부원 {club.memberCount}명</span>
            {club.isRecruiting && (
              <Badge tone="brand" className="ml-0.5">
                모집 중
              </Badge>
            )}
          </div>
          {note && <p className="mt-1 text-caption text-gray-600">{note}</p>}
        </div>
      </Link>
      {trailing && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          {trailing}
        </div>
      )}
    </li>
  );
}

export function CampaignRow({
  campaign,
  now,
}: {
  campaign: CampaignListItem;
  now?: Date;
}) {
  const dday = formatDday(campaign.applyDeadline, now);
  const value = formatKrw(campaign.offerValueKrw);
  return (
    <li>
      <Link
        href={`/campaigns/${campaign.id}`}
        className="block px-5 py-4 transition-colors hover:bg-gray-50 active:bg-gray-100"
      >
        <div className="flex items-center gap-1.5 text-caption">
          <span
            className={
              campaign.type === "venue_partnership"
                ? "font-semibold text-[#16675a]"
                : "font-semibold text-brand-700"
            }
          >
            {PARTNERSHIP_TYPE_LABEL[campaign.type]}
          </span>
          <span aria-hidden className="text-gray-300">
            ·
          </span>
          <span className="truncate text-gray-500">
            {campaign.business.name}
          </span>
          {campaign.isDemo && <DemoBadge />}
          {dday && (
            <span
              className={`ml-auto shrink-0 font-semibold tabular ${dday.startsWith("D-") && Number(dday.slice(2)) <= 7 ? "text-danger-600" : "text-gray-500"}`}
            >
              {dday}
            </span>
          )}
        </div>
        <p className="mt-1 line-clamp-2 text-body font-semibold text-gray-900">
          {campaign.title}
        </p>
        <p className="mt-0.5 line-clamp-1 text-label text-gray-600">
          {campaign.summary}
        </p>
        <div className="mt-1.5 flex flex-wrap gap-x-2 text-caption text-gray-500">
          {value && <span>제공 가치 {value}</span>}
          {campaign.slots && <span>모집 {campaign.slots}곳</span>}
          {campaign.targetCategories.length > 0 && (
            <span>
              {campaign.targetCategories
                .map((c) => CLUB_CATEGORY_LABEL[c])
                .join("·")}{" "}
              동아리
            </span>
          )}
        </div>
      </Link>
    </li>
  );
}

export function BusinessRow({ business }: { business: BusinessListItem }) {
  return (
    <li>
      <Link
        href={`/businesses/${business.slug}`}
        className="flex gap-3 px-5 py-4 transition-colors hover:bg-gray-50 active:bg-gray-100"
      >
        <OrgAvatar name={business.name} tone="business" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="truncate text-body font-semibold text-gray-900">
              {business.name}
            </p>
            {business.verified && <Verified label="사업자 확인 업체" />}
            {business.isDemo && <DemoBadge />}
          </div>
          <p className="mt-0.5 line-clamp-1 text-label text-gray-600">
            {business.shortDescription}
          </p>
          <div className="mt-1.5 flex items-center gap-2 text-caption text-gray-500">
            <span>{BUSINESS_CATEGORY_LABEL[business.category]}</span>
            <span aria-hidden className="text-gray-300">
              ·
            </span>
            <span>{business.region}</span>
            {business.openToPartnerships && (
              <Badge tone="success">제안 받는 중</Badge>
            )}
          </div>
        </div>
      </Link>
    </li>
  );
}

export function RowList({ children }: { children: React.ReactNode }) {
  return <ul className="divide-y divide-gray-100">{children}</ul>;
}
