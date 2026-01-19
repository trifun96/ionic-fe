import { useEffect, useState } from "react";
import {
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonSpinner,
} from "@ionic/react";
import { getProducts } from "../../api/apis";
import { Product } from "../../types/Product";
import ProductsList from "../ProductsList/ProductsList";

import "./HighlightProducts.css";

const Highlights = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const itemsPerLoad = 6;

  useEffect(() => {
    getProducts().then((data) => {
      const highlightedProducts = data.filter(
        (product: Product) => product.highlight === true
      );

      setProducts(highlightedProducts);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <IonContent>
        <div className="loading-box">
          <IonSpinner name="crescent" />
        </div>
      </IonContent>
    );
  }

  return (
    <IonGrid className="products-content">
      <IonRow>
        <IonCol size="12" sizeMd="3" className="filters-sidebar">
        </IonCol>
      <IonCol size="12" sizeMd="9" className="highlight-products-col">
  <div className="highlight-header">
    <h2>Izdvajamo iz ponude</h2>
    <span className="highlight-divider" />
  </div>

  <ProductsList
    products={products}
    visibleItems={itemsPerLoad}
  />
</IonCol>
      </IonRow>
    </IonGrid>
  );
};

export default Highlights;
