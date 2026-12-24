// src/components/products/StepWrapper.tsx
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface StepWrapperProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}

export default function StepWrapper({
  title,
  icon,
  children,
}: StepWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="px-3 py-4 sm:px-5 sm:py-5 lg:px-6 lg:py-6"
    >
      <div className="mb-5 flex items-center gap-3 border-b border-border pb-4 sm:mb-6">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-sky-50 text-brand-sky">
          {icon}
        </div>

        <h2 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {title}
        </h2>
      </div>

      {children}
    </motion.div>
  );
}
