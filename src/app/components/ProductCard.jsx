import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="bg-gray-100">
      <Link href={`/products/${product.id}`}>
        <div className="shadow-xl p-2 rounded hover:shadow cursor-pointer">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-auto border-b-blue-400 bg-white w-full object-cover rounded-2xl"
          />
          <div className="p-4">
            <h2 className="font-semibold mt-2 text-lg line-clamp-1">{product.title}</h2>
            <p>{product.price}</p>
            <p>{product.rating}</p>
            <p className="text-[12px] text-gray-500">{product.category}</p>
          </div>
        </div>
      </Link>
    </div>
  );
}
