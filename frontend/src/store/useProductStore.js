import { create } from "zustand";
import { productAPI } from "../services/api";
import toast from "react-hot-toast";

export const useProductStore = create((set, get) => ({
  // Product state
  products: [],
  loading: false,
  error: null,
  currentProduct: null,

  // form state
  formData: {
    name: "",
    price: "",
    image: "",
    description: "",
    retail_price: "",
  },

  setFormData: (formData) => set({ formData }),
  resetForm: () => set({ formData: { name: "", price: "", image: "", description: "", retail_price: "" } }),

  addProduct: async (e) => {
    e.preventDefault();
    const { formData } = get();
    set({ loading: true });

    try {
      const { formData } = get();
      await productAPI.create(formData);
      await get().fetchProducts();
      get().resetForm();
      toast.success("Product add successfully");

      document.getElementById("add_product_modal").close();
    } catch (error) {
      console.log("Error in addProduct function", error);
      toast.error("Something went wrong");
    } finally {
      set({ loading: false });
    }
  },

  fetchProducts: async () => {
    set({ loading: true });
    try {
      const response = await productAPI.getAll();
      set({ products: response.data.data, error: null });
    } catch (err) {
      if (err.response?.status === 429) {
        set({ error: "Rate Limit exceeded" });
      } else {
        set({ error: "Something went wrong", products: [] });
      }
    } finally {
      set({ loading: false });
    }
  },

  deleteProduct: async (id) => {
    set({ loading: true });

    try {
      await productAPI.delete(id);
      set((prev) => ({
        products: prev.products.filter((product) => product.id !== id),
      }));
      toast.success("Product deleted successfully");
    } catch (error) {
      console.log("Error in deleteProduct function", error);
      toast.error("Something Went Wrong");
    } finally {
      set({
        loading: false,
      });
    }
  },

  fetchProduct: async (id) => {
    set({ loading: true });

    try {
      const response = await productAPI.getById(id);
      set({
        currentProduct: response.data.data,
        formData: response.data.data, //prefill from with current product data
        error: null,
      });
    } catch (error) {
      console.log("Error in fetchProduct function", error);
      toast.error("Something went wrong");
    } finally {
      set({ loading: false });
    }
  },

  updateProduct: async (id) => {
    set({ loading: true });

    try {
      const { formData } = get();
      const response = await productAPI.update(id, formData);
      set({ currentProduct: response.data.data });
      toast.success("Product Updated Successfully");
    } catch (error) {
      console.log("Error in updateProduct function", error);
      toast.error("Something went wrong");
    } finally {
      set({ loading: false });
    }
  },
}));
