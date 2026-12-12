// 사용자에게 보이는 한국어 라벨. DB enum 값과 1:1로 대응한다.

export const CLUB_CATEGORIES = [
  "sports",
  "culture_arts",
  "academic",
  "hobby",
  "volunteer",
  "etc",
] as const;
export type ClubCategory = (typeof CLUB_CATEGORIES)[number];

export const CLUB_CATEGORY_LABEL: Record<ClubCategory, string> = {
  sports: "스포츠",
  culture_arts: "문화·예술",
  academic: "학술",
  hobby: "취미",
  volunteer: "봉사",
  etc: "기타",
};

export const BUSINESS_CATEGORIES = [
  "food_beverage",
  "sports_leisure",
  "fashion_beauty",
  "health_fitness",
  "education_books",
  "it_electronics",
  "venue_space",
  "etc",
] as const;
export type BusinessCategory = (typeof BUSINESS_CATEGORIES)[number];

export const BUSINESS_CATEGORY_LABEL: Record<BusinessCategory, string> = {
  food_beverage: "식음료",
  sports_leisure: "스포츠·레저",
  fashion_beauty: "패션·뷰티",
  health_fitness: "헬스·건강",
  education_books: "교육·도서",
  it_electronics: "IT·전자",
  venue_space: "공간·대관",
  etc: "기타",
};

export type PartnershipType = "product_sponsorship" | "venue_partnership";
export const PARTNERSHIP_TYPE_LABEL: Record<PartnershipType, string> = {
  product_sponsorship: "물품 협찬",
  venue_partnership: "시설 제휴",
};

export const REGIONS = [
  "서울",
  "경기",
  "인천",
  "세종",
  "대전",
  "충청",
  "강원",
  "부산",
  "대구",
  "광주",
  "울산",
  "경상",
  "전라",
  "제주",
] as const;

export function formatKrw(value: number | null | undefined): string | null {
  if (value == null) return null;
  if (value >= 10000 && value % 10000 === 0)
    return `${(value / 10000).toLocaleString("ko-KR")}만 원`;
  return `${value.toLocaleString("ko-KR")}원`;
}
