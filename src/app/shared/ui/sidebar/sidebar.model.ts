interface SidebarLink {
  label: string;
  route: string;
  badge?: number;
}

export interface SidebarSection {
  label: string;
  links: SidebarLink[];
}
