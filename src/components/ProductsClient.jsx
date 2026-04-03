"use client";

import { useEffect, useState } from "react";
import { fetchProducts, searchProducts } from "../services/api";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import ProductGrid from "../components/ProductGrid";
import Pagination from "../components/Pagination";
import { useProduct } from "../context /ProductContext";

const LIMIT = 10;

export default function ProductsClientComponent() {
  const {
    products,
    setProducts,
    loading,
    setLoading,
    setError,
    total,
    setTotal,
  } = useProduct();

  const [skip, setSkip] = useState(0);
  const [category, setCategory] = useState("");

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await fetchProducts(LIMIT, skip, category);
      setProducts(data.products);
      setTotal(data.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [skip, category]);

  const handleSearch = async (query) => {
    if (!query) return loadProducts();

    try {
      setLoading(true);
      const data = await searchProducts(query);
      setProducts(data.products);
      setTotal(data.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
       
        <div className="flex justify-between p-4 gap-2">
        <SearchBar onSearch={handleSearch} />
        <CategoryFilter setCategory={setCategory} />
        </div>


      <ProductGrid products={products} loading={loading} />

      <Pagination
        total={total}
        limit={LIMIT}
        skip={skip}
        setSkip={setSkip}
      />
    </div>
  );
}