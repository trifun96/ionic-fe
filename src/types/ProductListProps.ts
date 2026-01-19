import { Product } from "./Product";

export interface ProductListProps {
  products: Product[];
  visibleItems: number;
  loadingMore?: boolean;
  onShowMore?: () => void;
}