import { useNavigate } from "react-router-dom";
import { ArrowLeft, Package } from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import { useState } from "react";
import ProductForm from "./ProductForm";

export default function AddProduct() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);

  const API_URL: string = import.meta.env.VITE_API_URL;

  const handleSubmit = async (formData: FormData): Promise<void> => {
    setLoading(true);
    try {
      await axios.post(`${API_URL}/v1/products/create`, formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Product created successfully!");
      navigate("/dashboard/products");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message ?? "Failed to create product";
        toast.error(message);
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
          </button>

          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-md  text-brand-sky">
              <Package className="size-[18px]" />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold tracking-tight text-foreground sm:text-lg">
                Add New Product
              </h1>
              <p className="text-xs text-muted-foreground sm:text-[13px]">
                Create and manage your product
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 sm:py-8">
        <ProductForm onSubmit={handleSubmit} loading={loading} />
      </main>
    </div>
  );
}
