import { useEffect, useRef, useState } from "react";
import { IonSpinner } from "@ionic/react";
import { getProducts } from "../../api/apis";
import { Product } from "../../types/Product";

import "./NewProducts.css";

const NewProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getProducts().then((data) => {
      const newProducts = data.filter(
        (product: Product) => product.newProducts === true
      );

      setProducts(newProducts);
      setLoading(false);
    });
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const scrollAmount = 300;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  if (loading) {
    return (
      <div className="loading-box">
        <IonSpinner name="crescent" />
      </div>
    );
  }

return (
  <section className="new-products">
    <div className="new-products-header">
      <h2>Novi proizvodi</h2>
    </div>

    <div className="new-products-slider">
      <button
        className="slider-arrow left"
        onClick={() => scroll("left")}
      >
        ‹
      </button>

      <div className="new-products-list" ref={scrollRef}>
        {products.map((product) => (
          <div className="new-product-card" key={product.id}>
            <img src={product.imageUrl} alt={product.name} />
            <h4>{product.name}</h4>
            <p>{product.price} €</p>
          </div>
        ))}
      </div>

      <button
        className="slider-arrow right"
        onClick={() => scroll("right")}
      >
        ›
      </button>
    </div>
  </section>
);

};

export default NewProducts;
