import { memo, useState } from "react";
import {
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonImg,
  IonButton,
  IonModal
} from "@ionic/react";
import { Product } from "../../types/Product";

import "./ProductCard.css";
import { useCart } from "../../context/CartContext";

const ProductCard = ({ product }: { product: Product }) => {
  const [showModal, setShowModal] = useState(false);
  const { addToCart } = useCart();

  return (
    <IonCol size="12" sizeMd="6" sizeLg="4">
      <IonCard className="product-card">
        <IonImg
          src={product.imageUrl}
          className="product-image"
          onClick={() => setShowModal(true)}
        />

        <IonCardHeader>
          <IonCardTitle>{product.name}</IonCardTitle>
          <IonCardSubtitle>${product.price}</IonCardSubtitle>
        </IonCardHeader>

        <IonCardContent>
          <p>{product.description.substring(0, 80)}...</p>

          <IonButton expand="block" onClick={() => setShowModal(true)}>
            View Details
          </IonButton>

          <IonButton
            expand="block"
            color="success"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </IonButton>
        </IonCardContent>
      </IonCard>

        <IonModal
        isOpen={showModal}
        onDidDismiss={() => setShowModal(false)}
      >
        <div className="product-modal-content">
          <IonImg src={product.imageUrl} className="product-modal-img" />

          <IonCardHeader className="product-modal-header">
            <IonCardTitle>{product.name}</IonCardTitle>
            <IonCardSubtitle>${product.price}</IonCardSubtitle>
          </IonCardHeader>

          <IonCardContent className="product-modal-content-text">
            <p>{product.description}</p>
          </IonCardContent>

          <IonButton
            expand="block"
            onClick={() => setShowModal(false)}
            className="product-modal-close-btn"
          >
            Close
          </IonButton>
        </div>
      </IonModal>
    </IonCol>
  );
};

export default ProductCard;
