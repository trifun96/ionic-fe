import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonList,
  IonRadioGroup,
  IonRadio
} from "@ionic/react";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useOrders } from "../../context/OrderContext";
import "./Checkout.css";
import { useHistory } from 'react-router'

const Checkout = () => {

  const {
    cartItems,
    getItemTotal,
    getCartTotal,
    clearCart
  } = useCart();

  const { addOrder } = useOrders();
  const history = useHistory()

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleConfirmOrder = () => {
    if (!firstName || !lastName || !phone || !address) {
      alert("Molimo popunite sva polja");
      return;
    }

    addOrder({
      id: crypto.randomUUID(),
      items: cartItems,
      total: getCartTotal(),
      customer: {
        firstName,
        lastName,
        phone,
        address
      },
      paymentMethod: "pouzece",
      createdAt: new Date().toISOString()
    });
    history.push('/user-page')
    clearCart();
  };

  return (
    <IonPage>
      <IonButton className="button-button" onClick={() => history.goBack()}>
      Nazad
      </IonButton>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Checkout</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="checkout-content">

        <div className="checkout-cart">
          <h3>Vaša korpa</h3>

          {cartItems.map(item => (
            <div key={item.id} className="checkout-cart-item">
              <img src={item.imageUrl} alt={item.name} />

              <div className="checkout-cart-info">
                <span className="name">{item.name}</span>
                <span className="qty">x {item.quantity}</span>
              </div>

              <span className="price">
                ${getItemTotal(item.id).toFixed(2)}
              </span>
            </div>
          ))}

          <div className="cart-total">
            Total: <strong>${getCartTotal().toFixed(2)}</strong>
          </div>
        </div>

        <IonList className="checkout-form">
          <IonItem>
            <IonLabel position="stacked">Ime</IonLabel>
            <IonInput
              value={firstName}
              onIonChange={e => setFirstName(e.detail.value!)}
              required
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Prezime</IonLabel>
            <IonInput
              value={lastName}
              onIonChange={e => setLastName(e.detail.value!)}
              required
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Broj telefona</IonLabel>
            <IonInput
              type="tel"
              value={phone}
              onIonChange={e => setPhone(e.detail.value!)}
              required
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Adresa</IonLabel>
            <IonInput
              value={address}
              onIonChange={e => setAddress(e.detail.value!)}
              required
            />
          </IonItem>
        </IonList>

        <IonRadioGroup value="pouzece" className="payment-method">
          <IonItem>
            <IonLabel>Plaćanje pouzećem</IonLabel>
            <IonRadio slot="start" value="pouzece" />
          </IonItem>

          <IonItem disabled>
            <IonLabel>Kartica (uskoro)</IonLabel>
            <IonRadio slot="start" value="kartica" />
          </IonItem>
        </IonRadioGroup>

        <IonButton
          expand="block"
          className="confirm-btn"
          onClick={handleConfirmOrder}
        >
          Potvrdi porudžbinu
        </IonButton>

      </IonContent>
    </IonPage>
  );
};

export default Checkout;
