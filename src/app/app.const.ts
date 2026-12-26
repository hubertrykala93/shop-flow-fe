import { SidebarSection } from './shared/sidebar/sidebar.model';

export const sidebarConfig: SidebarSection[] = [
  {
    label: 'Shop',
    links: [
      {
        label: 'Products',
        route: 'admin/products',
        badge: 255,
      },
      {
        label: 'Categories',
        route: 'admin/categories',
        badge: 11,
      },
      {
        label: 'Discount Codes',
        route: 'admin/discount-codes',
        badge: 51,
      },
    ],
  },
  {
    label: 'Sales',
    links: [
      {
        label: 'Orders',
        route: 'admin/orders',
        badge: 5182,
      },
      {
        label: 'Reports',
        route: 'admin/reports',
      },
    ],
  },
  {
    label: 'Tools',
    links: [
      {
        label: 'Import CSV',
        route: 'admin/import-csv',
      },
      {
        label: 'Export CSV',
        route: 'admin/export-csv',
      },
    ],
  },
];
