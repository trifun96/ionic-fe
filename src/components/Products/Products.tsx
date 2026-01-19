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

import "./Products.css";
import ProductsFilters from "../ProductsFilter/ProductsFilter";
import ProductsList from "../ProductsList/ProductsList";

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ lower: 0, upper: 300 });
  const [visibleItems, setVisibleItems] = useState(6);
  const [loadingMore, setLoadingMore] = useState(false);

  const itemsPerLoad = 6;

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  console.log(search,'parent');
  

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesPrice =
      product.price >= priceRange.lower &&
      product.price <= priceRange.upper;

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    return matchesSearch && matchesPrice && matchesCategory;
  });

  const handleShowMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleItems((prev) => prev + itemsPerLoad);
      setLoadingMore(false);
    }, 700);
  };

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
      <IonGrid className="product-content">
        <IonRow>
          <IonCol size="12" sizeMd="3" className="filters-sidebar">
            <ProductsFilters
              search={search}
              onSearchChange={setSearch}
              selectedCategories={selectedCategories}
              onCategoryChange={(cat) =>
                setSelectedCategories((prev) =>
                  prev.includes(cat)
                    ? prev.filter((c) => c !== cat)
                    : [...prev, cat]
                )
              }
              priceRange={priceRange}
              onPriceChange={setPriceRange}
            />
          </IonCol>

          <IonCol size="12" sizeMd="9">
            <ProductsList
              products={filteredProducts}
              visibleItems={visibleItems}
              loadingMore={loadingMore}
              onShowMore={handleShowMore}
            />
          </IonCol>
        </IonRow>
      </IonGrid>
  );
};

export default Products;
