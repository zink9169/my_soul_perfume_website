import React from "react";
import { useProductStore } from "../store/useProductStore";
import {
  Banknote,
  CircleXIcon,
  ImageIcon,
  Package2Icon,
  PlusCircleIcon,
} from "lucide-react";

const AddProductModal = () => {
  const { addProduct, formData, setFormData, loading } = useProductStore();

  return (
    <dialog id="add_product_modal" className="modal">
      <div className="modal-box">
        {/* Close Button */}
        <form method="dialog">
          <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
            <CircleXIcon className="size-5" />
          </button>
        </form>
        {/* MODAL HEADER */}
        <h3 className="font-bold text-xl mb-8">Add New Product</h3>

        <form onSubmit={addProduct} className="space-y-6">
          <div className="grid gap-6">
            {/* Product Name Input */}

            <div className="form-control">
              <label className="label">
                <span className="label-text text-base font-medium">
                  Product Name
                </span>
              </label>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/50">
                  <Package2Icon className="size-5" />
                </div>

                <input
                  type="text"
                  placeholder="Enter product name"
                  className="input input-bordered w-full pl-10 py-3 focus:input-primary transition-colors duration-200"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
            </div>

            {/*Product Price Input  */}

            <div className="form-control">
              <label className="label">
                <span className="label-text text-base font-medium">Price</span>
              </label>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/50">
                  <Banknote className="size-5" />
                </div>

                <input
                  type="number"
                  min={0}
                  step={"0.01"}
                  placeholder="0.00"
                  className="input input-bordered w-full pl-10 py-3 focus:input-primary transition-colors duration-200"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                />
              </div>
            </div>

            {/*Product Image  */}

            <div className="form-control">
              <label className="label">
                <span className="label-text text-base font-medium">
                  Image URL
                </span>
              </label>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/50">
                  <ImageIcon className="size-5" />
                </div>

                <input
                  type="text"
                  placeholder="hhtps://example.com/image.jpg"
                  className="input input-bordered w-full pl-10 py-3 focus:input-primary transition-colors duration-200"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Product Description Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-base font-medium">
                  Description
                </span>
              </label>
              <textarea
                placeholder="Enter product description"
                className="textarea textarea-bordered w-full py-3 focus:textarea-primary transition-colors duration-200"
                value={formData.description || ""}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={4}
              />
            </div>

            {/* Retail Price Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-base font-medium">Retail Price</span>
              </label>
              <input
                type="number"
                min={0}
                step={"0.01"}
                placeholder="0.00"
                className="input input-bordered w-full py-3 focus:input-primary transition-colors duration-200"
                value={formData.retail_price || ""}
                onChange={(e) =>
                  setFormData({ ...formData, retail_price: e.target.value })
                }
              />
            </div>
          </div>

          {/* Modal Actions */}

          <div className="modal-action">
            <form method="dialog">
              <button className="btn btn-ghost"> Cancel</button>
            </form>

            <button
              type="submit"
              className="btn btn-primary min-w-[120px]"
              disabled={
                !formData.name || !formData.price || !formData.image || !formData.description || !formData.retail_price || loading
              }
            >
              {loading ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <>
                  <PlusCircleIcon className="size-5 mr-2" />
                  Add product
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
};

export default AddProductModal;
