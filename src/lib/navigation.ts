import type { ActiveContext } from "@/lib/domain/context";

export type NavKey =
  "home" | "dashboard" | "explore" | "bump" | "partnerships" | "my";

export type NavItem = {
  key: NavKey;
  label: string;
  href: string;
  match: string[];
};

const HOME: NavItem = { key: "home", label: "홈", href: "/", match: ["/"] };
const EXPLORE: NavItem = {
  key: "explore",
  label: "탐색",
  href: "/explore",
  match: ["/explore", "/clubs", "/campaigns", "/businesses"],
};
const BUMP: NavItem = {
  key: "bump",
  label: "Bump",
  href: "/bump",
  match: ["/bump"],
};
const PARTNERSHIPS: NavItem = {
  key: "partnerships",
  label: "제휴",
  href: "/partnerships",
  match: ["/partnerships"],
};
const MY: NavItem = {
  key: "my",
  label: "MY",
  href: "/my",
  match: ["/my", "/notifications", "/onboarding"],
};

export function navItemsFor(context: ActiveContext["kind"]): NavItem[] {
  switch (context) {
    case "club":
      // 운영 기능(/manage)은 홈의 '지금 할 일'과 동아리 관리 바로가기에서 들어간다.
      return [
        { ...HOME, match: ["/", "/manage"] },
        EXPLORE,
        BUMP,
        PARTNERSHIPS,
        MY,
      ];
    case "business":
      return [
        { ...HOME, href: "/biz", match: ["/biz"] },
        EXPLORE,
        PARTNERSHIPS,
        MY,
      ];
    default:
      return [HOME, EXPLORE, BUMP, PARTNERSHIPS, MY];
  }
}

export function isActive(item: NavItem, pathname: string): boolean {
  return item.match.some((m) =>
    m === "/"
      ? pathname === "/"
      : pathname === m || pathname.startsWith(`${m}/`),
  );
}

export function contextHome(context: ActiveContext["kind"]): string {
  return context === "business" ? "/biz" : "/";
}
