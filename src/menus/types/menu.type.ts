export interface Menu {
  id: string;
  label: string;
  slug?: string | null;
  parent_id?: string | null;
  depth: number;
  is_leaf: boolean;
}

export interface CreateMenuDTO {
  label: string;
  slug?: string | null;
  parent_id?: string | null;
  depth?: number;
  is_leaf?: boolean;
}

export interface UpdateMenuDTO {
  label?: string;
  slug?: string | null;
  parent_id?: string | null;
  depth?: number;
  is_leaf?: boolean;
}
