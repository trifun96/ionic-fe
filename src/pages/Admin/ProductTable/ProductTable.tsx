import { IonButton } from "@ionic/react";
import { useEffect, useState } from "react";
import { deleteProduct, getProducts } from "../../../api/apis";
import './ProductTable.css'
import { Product } from "../../../types/Product";
import { ProductTableProps } from "../../../types/ProductTableProps";

const ProductsTable = ({ onEdit, refreshTrigger }: ProductTableProps) => {
  const [products, setProducts] = useState<Product[]>([]);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this product?")) return;

    await deleteProduct(id);
    loadProducts();
  };

  useEffect(() => {
    loadProducts();
  }, [refreshTrigger]);

  return (
    <div className="wrapper">
      <h2>Product List</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price (€)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product: Product) => (
            <tr key={product.id}>
              <td>
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  style={{ width: "70px", borderRadius: "8px" }}
                />
              </td>
              <td>{product.name}</td>
              <td>{product.description}</td>
              <td>{product.price}</td>
              <td>

                <IonButton color="secondary" size="small" onClick={() => onEdit && onEdit(product)}>
                  Edit
                </IonButton>
                <IonButton color="danger" size="small" onClick={() => handleDelete(product.id)}>
                  Delete
                </IonButton>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductsTable;