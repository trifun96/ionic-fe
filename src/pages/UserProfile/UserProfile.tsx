import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton
} from "@ionic/react";
import { useOrders } from "../../context/OrderContext";
import "./UserProfile.css";
import { Order } from "../../types/OrderContextType";
import { useHistory} from 'react-router'

const UserProfile = () => {
  const { orders } = useOrders();

  const history = useHistory()

  return (
    <IonPage>
      <IonHeader>
        <IonButton className="button" onClick={() => history.goBack()}>
        Nazad
      </IonButton>
        <IonToolbar>
          <IonTitle>Moje porudžbine</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="profile-content">

        {orders.length === 0 ? (
          <p className="empty-orders">Nemate još porudžbina.</p>
        ) : (
          orders.map((order:Order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <span>Porudžbina #{order.id.slice(0, 6)}</span>
                <span>
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="order-items">
                {order.items.map(item => (
                  <div key={item.id} className="order-item">
                    <img src={item.imageUrl} alt={item.name} />
                    <div>
                      <p>{item.name}</p>
                      <small>x {item.quantity}</small>
                    </div>
                    <strong>
                      ${(item.price * item.quantity).toFixed(2)}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="order-total">
                Total: <strong>${order.total.toFixed(2)}</strong>
              </div>

              <div className="order-status">
                Plaćanje: pouzećem
              </div>
            </div>
          ))
        )}

      </IonContent>
    </IonPage>
  );
};

export default UserProfile;
