import { IonSearchbar, IonRange } from "@ionic/react";
import { ProductsFilterProps } from "../../types/ProductsFilterProps";

const categories = ["tracksuits", "shoes", "jackets", "jeans"];

const ProductsFilters =
  ({
    search,
    onSearchChange,
    selectedCategories,
    onCategoryChange,
    priceRange,
    onPriceChange,
  }: ProductsFilterProps) => {
    console.log(search,'searchVChild');
    
    return (
      <>
        <IonSearchbar
          value={search}
          onIonInput={(e) =>
            onSearchChange(
              (e.target as HTMLIonSearchbarElement).value || ""
            )
          }
          placeholder="Search products..."
          debounce={800}
          className="search-bar"
        />

        <div className="price-filter">
          <h4>Filter by price</h4>

          <IonRange
            dualKnobs
            min={0}
            max={300}
            step={1}
            value={priceRange}
            onIonChange={(e) =>
              onPriceChange(
                e.detail.value as { lower: number; upper: number }
              )
            }
          />

          <div className="price-values">
            <span>{priceRange.lower} €</span>
            <span>{priceRange.upper} €</span>
          </div>
        </div>

        <div className="category-filter">
          <h4>Category</h4>

          {categories.map((cat) => (
            <label key={cat} className="checkbox-item">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => onCategoryChange(cat)}
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>
      </>
    );
  }

export default ProductsFilters;
