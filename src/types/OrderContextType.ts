import { Product } from "./Product";

export interface Order {
  id: string;
  items: Product[];
  total: number;
  customer: {
    firstName: string;
    lastName: string;
    phone: string;
    address: string;
  };
  paymentMethod: "pouzece";
  createdAt: string;
}
