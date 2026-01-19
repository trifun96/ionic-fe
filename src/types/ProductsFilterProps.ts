export type ProductsFilterProps = {
  search: string;
  onSearchChange: (value: string) => void;
  selectedCategories: string[];
  onCategoryChange: (category: string) => void;
  priceRange: { lower: number; upper: number };
  onPriceChange: (range: { lower: number; upper: number }) => void;
};