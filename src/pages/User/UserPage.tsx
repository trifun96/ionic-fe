import { IonContent, IonPage } from "@ionic/react";
import MainLayout from "../../components/MainLayout/MainLayout";
import Products from "../../components/Products/Products";
import Benefits from "../../components/Benefits/Benefits";
import Footer from "../../components/Footer/Footer";
import './UserPage.css'
import FooterLinks from "../../components/FooterLinks/FooterLinks";
import Highlights from "../../components/HighlightProducts/HighlightProducts";
import NewProducts from "../../components/NewProducts/NewProducts";

const UserPage = () => {
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("firstName");
    window.location.href = "/home";
  };

  return (
<IonPage>
  <MainLayout role={role} onLogout={logout}>
    <Products />
    <Highlights/>
    <NewProducts/>
    <Benefits />
    <FooterLinks/>
    <Footer />
  </MainLayout>
</IonPage>

  );
};

export default UserPage;
