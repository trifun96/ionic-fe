import { useState } from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonModal, IonContent } from '@ionic/react';
import { useIonRouter } from '@ionic/react';

import { loginApi, signupApi } from '../../api/apis';
import MainLayout from '../../components/MainLayout/MainLayout';
import AuthForm from '../../components/AuthForm/AuthForm';
import './Home.css'
import { AuthFormData } from '../../types/AuthFormData';

type FormType = 'signup' | 'login' | null;

const Home = () => {
  const [formType, setFormType] = useState<FormType>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));
  const [role, setRole] = useState<string | null>(localStorage.getItem("role"));

  const router = useIonRouter();

  const handleSubmit = async (data: AuthFormData) => {
    console.log(data, 'data');

    try {
      let response: any;

     if  (formType === 'signup') {
        response = await signupApi(data);
      } else if (formType === 'login') {
        response = await loginApi(data);
      } else return;

      if (response.token && response.role && response.firstName) {
        localStorage.setItem("token", response.token);
        localStorage.setItem("role", response.role);
        localStorage.setItem("firstName", response.firstName);

        setToken(response.token);
        setRole(response.role);

        router.push(response.role === "admin" ? "/admin/dashboard" : "/user-page");
      }

      setFormType(null);
    } catch (err) {
      console.error(err);
      alert("Problem with connection to server");
    }
  };

  const closeModal = () => {
       setFormType(null);
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('firstName');
    setToken(null);
    setRole(null);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <MainLayout
            role={role}
            onLogout={handleLogout}
            onLogin={() => setFormType("login")}
            onSignup={() => setFormType("signup")}
          >
          </MainLayout>
        </IonToolbar>
      </IonHeader>

      <IonModal isOpen={!!formType} onDidDismiss={() => closeModal()}>
        <AuthForm type={formType!} onSubmit={handleSubmit} onClose={() => closeModal()} />
      </IonModal>

      <IonContent className="ion-padding">
        <div className="center">
          <h1>Welcome to Ionic Presentation App</h1>

          <p>
            Please log in or sign up to view your items or add new products.
          </p>

          {!token && (
            <>
              <IonButton
                expand="block"
                color="primary"
                onClick={() => setFormType("login")}
              >
                Login
              </IonButton>

              <IonButton
                expand="block"
                color="medium"
                fill="outline"
                onClick={() => setFormType("signup")}
              >
                Sign Up
              </IonButton>
            </>
          )}

          {token && (
            <IonButton
              expand="block"
              color="secondary"
              className="dashboard-btn"
              routerLink={role === "admin" ? "/admin/dashboard" : "/user-page"}
            >
              Continue to Dashboard
            </IonButton>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
