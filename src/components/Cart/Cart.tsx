import {
  IonModal,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonImg,
  IonText
} from "@ionic/react";
import { useCart } from "../../context/CartContext";
import "./Cart.css";
import { useHistory } from "react-router";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const CartModal = ({ isOpen, onClose }: Props) => {
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity, getItemTotal, getCartTotal } = useCart();
  const history = useHistory();

  return (
    <IonModal
      isOpen={isOpen}
      onDidDismiss={onClose}
      backdropDismiss
      cssClass="cart-modal"
    >
      <IonContent className="cart-content">
        <div className="cart-header">
          <h2>Cart 🛒</h2>
          <IonButton fill="clear" onClick={onClose}>✕</IonButton>
        </div>

        {!cartItems.length ? (
          <IonText className="empty-cart">Cart is empty</IonText>
        ) : (
          <IonList className="cart-list">
            {cartItems.map((item, index) => (
              <IonItem key={index} lines="none" className="cart-item">
                <IonImg src={item.imageUrl} className="cart-item-img" />
                <IonLabel className="cart-item-label">
                  <h3>{item.name}</h3>
                <p>${getItemTotal(item.id).toFixed(2)}</p>
                <div className="quantity-control">
                <IonButton size="small" fill="outline" onClick={() => decreaseQuantity(item.id)}>-</IonButton>
                <span className="quantity">{item.quantity}</span>
                <IonButton size="small" fill="outline" onClick={() => increaseQuantity(item.id)}>+</IonButton>
                </div>
                </IonLabel>
                <IonButton
                  fill="clear"
                  color="danger"
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  ✕
                </IonButton>
              </IonItem>
            ))}
          </IonList>
        )}

        {cartItems.length > 0 && (
          <IonButton expand="block" className="checkout-btn" onClick={() => {onClose(); history.push('/checkout')}}>
            Checkout
          </IonButton>
        )}
      </IonContent>
    </IonModal>
  );
};

export default CartModal;
