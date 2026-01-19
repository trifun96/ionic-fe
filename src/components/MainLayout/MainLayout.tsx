import { useState } from "react";
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent
} from "@ionic/react";
import './MainLayout.css'
import CartModal from "../Cart/Cart";
import { useCart } from "../../context/CartContext";
import { useHistory } from 'react-router'

interface Props {
  children?: React.ReactNode;
  role?: string | null;
  onLogout: () => void;
  onLogin?: () => void;
  onSignup?: () => void;
}

const MainLayout = ({ children, role, onLogout, onLogin, onSignup }: Props) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const firstName = localStorage.getItem("firstName") || "User";
  const {cartItems} = useCart()

  const history = useHistory()

  return (
     <>
  <IonHeader>
    <IonToolbar>
      <IonTitle onClick={() => window.location.reload()}>
        Ionic App
      </IonTitle>

      <IonButtons slot="end">
        {!role && (
          <>
            <IonButton onClick={onSignup}>Sign Up</IonButton>
            <IonButton onClick={onLogin}>Log In</IonButton>
          </>
        )}

        {role && (
          <div className="header-right">
            <button
              className="profile-btn"
              onClick={() => setShowDropdown(prev => !prev)}
            >
              Profile
            </button>
              {role === "user" && <button
                className="profile-btn cart-btn"
                onClick={() => setShowCart(true)}
                >
                  🛒
                {cartItems.length > 0 && (
                <span className="cart-count">{cartItems.length}</span>
                )}
              </button>}
          </div>
        )}
      </IonButtons>
    </IonToolbar>
  </IonHeader>

  {showDropdown && (
    <div className="profile-dropdown">
      <p onClick={() => history.push('/user-page/profile')}>Hello, {firstName}</p>
      <button onClick={onLogout}>Logout</button>
    </div>
  )}

  {role && (
    <CartModal
      isOpen={showCart}
      onClose={() => setShowCart(false)}
    />
  )}

  <IonContent>{children}</IonContent>
</>

  );
};

export default MainLayout;
