export interface CategoryResponse extends Category {
  children: CategoryResponse[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}
