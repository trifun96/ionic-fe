import { Product } from "./Product";

export interface ProductFormProps {
  mode: "add" | "edit";
  product: Product;
  onSubmit: (data: FormData) => void;
}