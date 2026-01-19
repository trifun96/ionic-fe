import { memo } from "react";
import { IonRow, IonButton, IonSpinner } from "@ionic/react";
import ProductCard from "../ProductCard/ProductCard";
import { ProductListProps } from "../../types/ProductListProps";

const ProductsList = ({ products, visibleItems, loadingMore, onShowMore }: ProductListProps) => {
    const currentProducts = products.slice(0, visibleItems);

    return (
      <>
        {currentProducts.length === 0 && (
          <p className="text">Nema rezultata za traženu pretragu</p>
        )}

        <IonRow>
          {currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </IonRow>

        {visibleItems < products.length && (
          <div className="show-more-box">
            {loadingMore ? (
              <IonSpinner name="crescent" />
            ) : (
              <IonButton expand="block" onClick={onShowMore}>
                Show More
              </IonButton>
            )}
          </div>
        )}
      </>
    );
  };

export default ProductsList;
