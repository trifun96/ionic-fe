import { AuthFormData } from "../types/AuthFormData";

const API_URL = "http://localhost:3000/api";

export const signupApi = async (data: AuthFormData) => {
  const res = await fetch(`${API_URL}/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const loginApi = async (data: AuthFormData) => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const addProduct = async (data:FormData) => {
  const res = await fetch(`${API_URL}/products`, {
    method:"POST",
    body: data,
  })

  return res.json();
}

export const getProducts = async () => {
  const res = await fetch(`${API_URL}/products`);
  return res.json();
};

export const deleteProduct = async (id: number) => {
  console.log(id,'id')
  const res = await fetch(`${API_URL}/products/${id}`, {
    method: "DELETE"
  });
  return res.json();
};

export const updateProduct = async (data: FormData) => {
  const id = data.get("id");

  const res = await fetch(`${API_URL}/products/${id}`, {
    method: "PUT",
    body: data,
  });

  return res.json();
};

