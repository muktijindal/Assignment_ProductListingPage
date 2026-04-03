import { notFound } from "next/navigation";
import { fetchProductById } from "../../../services/api";
import { IndianRupee } from 'lucide-react';

export default async function ProductDetail({ params }) {
  const { id } = await params;

  let product;

  try {
    product = await fetchProductById(id);
  } catch (error) {
    return notFound();
  }

  return (
    <div className="p-6 flex gap-10 items-center justify-center pt-10">
      <div>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full max-w-md h-[400px] bg-gray-200 rounded-2xl"
        />
      </div>

      <div className="w-100 space-y-3">
        <h1 className="text-2xl font-bold  ">{product.title}</h1>

        <p className="text-gray-600">{product.description}</p>
<div className="flex items-center">
<IndianRupee size={18}/>
<p className="">{product.price}</p>
</div>

        <p>Rating: {product.rating}</p>
        <p>{product.category}</p>
        <button className="bg-black py-3 px-6 text-white rounded-xl hover:cursor-pointer"> Add to Cart</button>
      </div>
    </div>
  );
}
