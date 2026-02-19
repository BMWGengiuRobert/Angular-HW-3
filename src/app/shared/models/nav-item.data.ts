export interface NavItem {
    icon: string;
    label: string;
    route: string;
}

export const navItems: NavItem[] = [
  { icon: '📊', label: 'Table', route: '/' },
  { icon: '📈', label: 'Statistics', route: '/statistics' }
];