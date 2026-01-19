import { AuthFormData } from "./AuthFormData";

export interface AuthFormProps {
  type: 'signup' | 'login';
  onSubmit: (data: AuthFormData) => void;
  onClose: () => void;
}