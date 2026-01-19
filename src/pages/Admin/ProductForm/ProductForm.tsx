import { useState, useEffect } from "react";
import {
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
  IonCard,
  IonCardContent,
} from "@ionic/react";
import { ProductFormProps } from "../../../types/ProductFormProps";

const ProductForm = ({ mode, product, onSubmit }: ProductFormProps) => {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState<File | null>(null);

  useEffect(() => {
    if (mode === "edit" && product) {
      setName(product.name);
      setDesc(product.description);
      setPrice(product.price.toString());
    }
  }, [mode, product]);

  const handleSubmit = () => {
    if (!name || !desc || !price) {
      alert("All fields except image are required");
      return;
    }

    if (mode === "add" && !image) {
      alert("Image is required for new products");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", desc);
    formData.append("price", price);

    if (image) {
      formData.append("image", image);
    }

    if (mode === "edit" && product?.id) {
      formData.append("id", product.id.toString());
    }

    onSubmit(formData);

    if (mode === "add") {
      setName("");
      setDesc("");
      setPrice("");
      setImage(null);
    }
  };

  return (
    <IonCard>
      <IonCardContent>
        <h2 style={{ marginBottom: 16 }}>
          {mode === "add" ? "Add Product" : "Edit Product"}
        </h2>

        <IonItem>
          <IonLabel position="floating">Product Name</IonLabel>
          <IonInput
            value={name}
            onIonInput={(e) => setName(e.detail.value!)}
          />
        </IonItem>

        <IonItem>
          <IonLabel position="floating">Description</IonLabel>
          <IonTextarea
            value={desc}
            onIonInput={(e) => setDesc(e.detail.value!)}
          />
        </IonItem>

        <IonItem>
          <IonLabel position="floating">Price (€)</IonLabel>
          <IonInput
            type="number"
            value={price}
            onIonInput={(e) => setPrice(e.detail.value!)}
          />
        </IonItem>

        <IonItem lines="none" className="ion-padding-vertical">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />
        </IonItem>

        <IonButton expand="block" onClick={handleSubmit}>
          {mode === "add" ? "Add Product" : "Save Changes"}
        </IonButton>
      </IonCardContent>
    </IonCard>
  );
};

export default ProductForm;
