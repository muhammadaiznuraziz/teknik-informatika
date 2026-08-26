import { TabType } from "../../types";

export interface NavLinkItem {
  label: string;
  tab: TabType;
  sectionId?: string;
}

export interface CardNavItem {
  label: string;
  links: NavLinkItem[];
}