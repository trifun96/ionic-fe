import { IonFooter, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon } from "@ionic/react";
import { logoGithub, logoInstagram } from "ionicons/icons";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <IonFooter>
      <IonToolbar>
        <IonButtons slot="start">
          <IonButton routerLink="/home">Home</IonButton>
          <IonButton routerLink="/about">O nama</IonButton>
        </IonButtons>

        <IonTitle size="small" className="ion-text-center">
          © {year} Ionic
        </IonTitle>

        <IonButtons slot="end">
          <IonButton href="https://github.com">
            <IonIcon icon={logoGithub} />
          </IonButton>
          <IonButton href="https://instagram.com">
            <IonIcon icon={logoInstagram} />
          </IonButton>
        </IonButtons>
      </IonToolbar>
    </IonFooter>
  );
};

export default Footer;
