// src/components/products/StepFinish.tsx
import BackButton from "@/shared/BackButton";
import StepWrapper from "@/shared/StepWrapper";
import { motion } from "framer-motion";
import { Sparkles, Package } from "lucide-react";

type Props = {
  onSubmit: (data: FormData) => Promise<void>; // <-- Now accepts FormData
  loading: boolean;
  onBack: () => void;
};

export default function StepFinish({ onSubmit, loading, onBack }: Props) {
  const handlePublish = () => {
    const formData = new FormData();
    // You can pre-fill with defaults or saved draft here
    formData.append("name", "Quick Product");
    formData.append("price", "999");
    formData.append("stock", "100");
    // Add more defaults if you want

    onSubmit(formData);
  };

  // return (
  //   <StepWrapper
  //     title="Ready to launch?"
  //     icon={<Sparkles className="w-8 h-8 text-yellow-500" />}
  //   >
  //     <div className="text-center py-12">
  //       <motion.div
  //         initial={{ scale: 0 }}
  //         animate={{ scale: 1 }}
  //         transition={{ type: "spring" }}
  //         className="w-40 h-40 mx-auto bg-linear-to-br from-blue-500 to-sky-600 rounded-3xl flex items-center justify-center shadow-2xl mb-8"
  //       >
  //         <Package className="w-20 h-20 text-white" />
  //       </motion.div>

  //       <h2 className="text-4xl font-bold mb-4">Your product is ready!</h2>

  //       <div className="flex gap-6 justify-center">
  //         <BackButton onClick={onBack} label="Back to Photos" />
  //         <button
  //           onClick={handlePublish}
  //           disabled={loading}
  //           className="px-12 py-6 bg-linear-to-r from-blue-600 to-sky-600 text-white rounded-2xl font-bold text-xl shadow-2xl hover:shadow-blue-600/50 transform hover:-translate-y-1 transition flex items-center gap-4"
  //         >
  //           {loading ? "Publishing..." : "Publish Product Now — Free"}
  //         </button>
  //       </div>
  //     </div>
  //   </StepWrapper>
  // );

  return (
    <StepWrapper
      title="Ready to launch?"
      icon={<Sparkles className="size-4 text-brand-sky" />}
    >
      <div className="py-6 text-center sm:py-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring" }}
          className="mx-auto mb-4 flex size-14 items-center justify-center rounded-md border border-sky-200 bg-sky-50"
        >
          <Package className="size-7 text-brand-sky" />
        </motion.div>

        <h2 className="text-lg font-semibold text-foreground">
          Your product is ready!
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Review your details and publish your product.
        </p>

        <div className="mx-auto mt-6 flex max-w-md gap-3">
          <BackButton onClick={onBack} label="Back to Photos" />

          <button
            onClick={handlePublish}
            disabled={loading}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              loading
                ? "cursor-not-allowed bg-muted text-muted-foreground"
                : "bg-brand-sky text-white hover:bg-brand-sky/90"
            }`}
          >
            {loading ? "Publishing..." : "Publish Product"}
          </button>
        </div>
      </div>
    </StepWrapper>
  );
}
