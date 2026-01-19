import {
  IonGrid,
  IonRow,
  IonCol,
  IonText,
  IonInput,
  IonButton,
} from "@ionic/react";
import './FooterLinks.css'

const FooterLinks = () => {
  return (
    <div className="footer-wrapper">
    <IonGrid className="footer-links">
      <IonRow>
        <IonCol size="12" sizeMd="3">
          <IonText>
            <h3>Kategorije</h3>
            <ul>
              <li>Farmerke</li>
              <li>Komplet trenerke</li>
              <li>Cipele</li>
              <li>Zimske jakne</li>
            </ul>
          </IonText>
        </IonCol>

        <IonCol size="12" sizeMd="3">
          <IonText>
            <h3>Informacije</h3>
            <ul>
              <li>Informacije o dostavi</li>
              <li>Zamena i reklamacije</li>
              <li>Najčešća pitanja</li>
            </ul>
          </IonText>
        </IonCol>

        <IonCol size="12" sizeMd="3">
          <IonText>
            <h3>Butik</h3>
            <ul>
              <li>Kontakt</li>
              <li>Kako kupiti</li>
            </ul>
          </IonText>
        </IonCol>

        <IonCol size="12" sizeMd="3">
          <IonText>
            <h3>Prijavite se na newsletter</h3>
            <p>Ne propusti sniženja i do 30%!</p>
          </IonText>

          <IonInput
            type="email"
            placeholder="Email adresa"
            fill="outline"
          />

          <IonButton expand="block" className="newsletter-btn">
            ŽELIM DA DOBIJAM KUPONE SA POPUSTOM
          </IonButton>
        </IonCol>
      </IonRow>
    </IonGrid>
</div>
  );
};

export default FooterLinks;
