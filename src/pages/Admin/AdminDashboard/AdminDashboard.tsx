import { IonPage } from "@ionic/react";
import MainLayout from "../../../components/MainLayout/MainLayout";

import { addProduct, updateProduct } from "../../../api/apis";
import { useState } from "react";
import ProductsTable from "../ProductTable/ProductTable";
import ProductForm from "../ProductForm/ProductForm";
import { Product } from "../../../types/Product";

const AdminDashboard = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const role = localStorage.getItem("role");

  const handleSubmit = async (formData: FormData) => {
    try {
      if (editingProduct) {
        console.log(editingProduct, 'editingProduct');
        
        await updateProduct(formData);
        alert("Product updated!");
      } else {
        await addProduct(formData);
        alert("Product added!");
      }

      setRefreshTrigger(prev => prev + 1);
      console.log(refreshTrigger,'refreshTrigger');
      
      setEditingProduct(null);
      setShowForm(false);

    } catch (error) {
      console.error(error);
      alert("Error saving product");
    }
  };

    const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem('firstName')
    window.location.href = "/home";
  };


  return (
    <IonPage>
      <MainLayout role={role} onLogout={logout}>
        <h1 style={{ padding: "20px" }}>Admin Dashboard</h1>
        <button
          style={{ margin: "20px", padding: "10px 20px" }}
          onClick={() => {
            if (showForm && !editingProduct) {
              setShowForm(false);
            }
            else {
              setEditingProduct(null);
              setShowForm(true);
            }
          }}
        >
          Add New Product
        </button>

        {showForm && (
          <ProductForm
            mode={editingProduct ? "edit" : "add"}
            product={editingProduct}
            onSubmit={handleSubmit}
          />
        )}

        <ProductsTable
          refreshTrigger={refreshTrigger}
          onEdit={(product: Product) => {
            setEditingProduct(product);
            setShowForm(true);
          }}
        />

      </MainLayout>
    </IonPage>
  );
};

export default AdminDashboard;
