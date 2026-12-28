import { AdminStatistics } from './data-access/statistics/admin-statistics.model';
import { SidebarSection } from './shared/ui/sidebar/sidebar.model';

export const sidebarConfig = (statistics: AdminStatistics): SidebarSection[] => [
  {
    label: 'Shop',
    links: [
      {
        label: 'Products',
        route: 'admin/products',
        badge: statistics.products,
      },
      {
        label: 'Categories',
        route: 'admin/categories',
        badge: statistics.categories,
      },
      {
        label: 'Discount Codes',
        route: 'admin/discount-codes',
      },
    ],
  },
  {
    label: 'Sales',
    links: [
      {
        label: 'Orders',
        route: 'admin/orders',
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
