import { Banknote, BanknoteIcon, Edit2Icon, Trash2Icon } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { useProductStore } from "../store/useProductStore";

const ProductCard = ({ product }) => {
  console.log("ProductCard", product);

  const { deleteProduct } = useProductStore();
  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300">
      <figure className="relative pt-[56.25%]">
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title text-lg font-semibold">{product.name}</h2>
        <p className="text-2xl font-bold text-primary">
          {Number(product.price).toFixed(2)} MMK
        </p>
        {product.retail_price && (
          <p className="text-base font-semibold text-secondary">
            Retail Price: {Number(product.retail_price).toFixed(2)} MMK
          </p>
        )}
        {product.description && (
          <p className="text-base text-gray-600 mt-2 line-clamp-3">{product.description}</p>
        )}
      </div>

      {/* Card Actions */}
      <div className="card-actions justify-end mb-4 mr-4">
        <Link
          to={`/product/${product.id}`}
          className="btn btn-sm btn-info btn-outline"
        >
          <Edit2Icon className="size-4" />
        </Link>

        <button
          className="btn btn-sm btn-error btn-outline"
          onClick={() => deleteProduct(product.id)}
        >
          <Trash2Icon className="size-4" />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
