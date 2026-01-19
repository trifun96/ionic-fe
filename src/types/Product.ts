export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  quantity:number;
  imageUrl: string;
  category:string;
  highlight:boolean;
  newProducts:boolean
}