export interface CategoryTree extends Category {
  children: CategoryTree[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}
