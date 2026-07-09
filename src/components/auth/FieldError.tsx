"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

interface FieldErrorProps {
  message: string | null;
}

export default function FieldError({ message }: FieldErrorProps) {
  return (
    <div className="h-4 mt-1 ml-1">
      <AnimatePresence mode="wait">
        {message && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="flex items-center gap-1 text-[11px] font-semibold text-red-500 leading-4"
          >
            <AlertCircle className="w-3 h-3 flex-shrink-0" />
            <span>{message}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
