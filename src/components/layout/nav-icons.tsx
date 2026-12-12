import {
  Compass,
  Handshake,
  House,
  LayoutDashboard,
  MapPinCheck,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { NavKey } from "@/lib/navigation";

export const NAV_ICONS: Record<NavKey, LucideIcon> = {
  home: House,
  dashboard: LayoutDashboard,
  explore: Compass,
  bump: MapPinCheck,
  partnerships: Handshake,
  my: UserRound,
};
