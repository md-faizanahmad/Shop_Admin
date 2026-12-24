import { motion } from "framer-motion";
import { Check } from "lucide-react";

const steps = ["Basic", "Pricing", "Photos", "Features", "Finish"];

export default function StepProgress({
  currentStep,
  totalSteps = 5,
}: {
  currentStep: number;
  totalSteps?: number;
}) {
  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="mb-5 w-full">
      <div className="mb-4 flex items-center">
        {steps.map((label, i) => (
          <div key={i} className="flex flex-1 items-center gap-1.5 sm:gap-2.5">
            <div
              className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-medium transition-colors sm:size-8 ${
                i <= currentStep
                  ? "border-brand-sky bg-brand-sky text-white"
                  : "border-border bg-white text-muted-foreground"
              }`}
            >
              {i < currentStep ? <Check className="size-3.5" /> : i + 1}
            </div>

            <span
              className={`hidden whitespace-nowrap text-xs font-medium sm:block ${
                i <= currentStep ? "text-brand-sky" : "text-muted-foreground"
              }`}
            >
              {label}
            </span>

            {i < steps.length - 1 && (
              <div className="h-px min-w-2 flex-1 overflow-hidden bg-border">
                <motion.div
                  className="h-full bg-brand-sky"
                  initial={{ width: 0 }}
                  animate={{ width: i < currentStep ? "100%" : "0%" }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <motion.div
          className="h-full rounded-full bg-brand-sky"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
