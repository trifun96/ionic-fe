import { Product } from "./Product";

export interface ProductTableProps {
  onEdit?: (product: Product) => void;
  refreshTrigger?: number | string;
}