export interface FormState {
  name: string;
  description: string;
  price: string;
  image: File | null;
  preview?: string;
}