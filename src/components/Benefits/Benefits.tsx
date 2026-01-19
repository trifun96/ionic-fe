import {
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonText,
} from "@ionic/react";
import {
  refreshOutline,
  carOutline,
  headsetOutline,
  flashOutline,
} from "ionicons/icons";
import './Benefits.css'

const Benefits = () => {
  return (
    <IonGrid className="benefits">
      <IonRow>
        <IonCol size="12" sizeMd="3" className="benefit-item">
          <IonIcon icon={refreshOutline} size="large" />
          <IonText>
            <h3>Povrat robe</h3>
            <p>u roku od 14 dana</p>
          </IonText>
        </IonCol>

        <IonCol size="12" sizeMd="3" className="benefit-item">
          <IonIcon icon={carOutline} size="large" />
          <IonText>
            <h3>Besplatna dostava</h3>
            <p>za sve narudžbe</p>
          </IonText>
        </IonCol>

        <IonCol size="12" sizeMd="3" className="benefit-item">
          <IonIcon icon={headsetOutline} size="large" />
          <IonText>
            <h3>Online podrška</h3>
            <p>24/7 dostupna</p>
          </IonText>
        </IonCol>

        <IonCol size="12" sizeMd="3" className="benefit-item">
          <IonIcon icon={flashOutline} size="large" />
          <IonText>
            <h3>Brza dostava</h3>
            <p>1–3 radna dana</p>
          </IonText>
        </IonCol>
      </IonRow>
    </IonGrid>
  );
};

export default Benefits;
