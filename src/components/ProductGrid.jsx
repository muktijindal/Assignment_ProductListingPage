import ProductCard from "./ProductCard";

export default function ProductGrid({ products, loading }) {
  if (loading) return <p>Loading...</p>;
  if (!products.length) return <p>No products found</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
}