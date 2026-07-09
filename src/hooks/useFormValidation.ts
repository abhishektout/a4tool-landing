"use client";

import { useState, useCallback, useMemo } from "react";
import {
  type ValidationSchema,
  type ValidationErrors,
  validateField,
  validateForm,
  isFormValid,
} from "@/lib/validation";

interface UseFormValidationOptions<T extends Record<string, string>> {
  initialValues: T;
  schema: ValidationSchema;
  onSubmit: (values: T) => void | Promise<void>;
}

export function useFormValidation<T extends Record<string, string>>({
  initialValues,
  schema,
  onSubmit,
}: UseFormValidationOptions<T>) {
  const [values, setValues] = useState<T>(initialValues);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  // Compute errors from current values
  const errors: ValidationErrors = useMemo(
    () => validateForm(values, schema),
    [values, schema]
  );

  /** Whether to show an error for a given field (only after touch or submit attempt). */
  const getFieldError = useCallback(
    (field: string): string | null => {
      if (!touched[field] && !submitAttempted) return null;
      return errors[field] ?? null;
    },
    [errors, touched, submitAttempted]
  );

  /** Whether a field currently has a visible error. */
  const hasError = useCallback(
    (field: string): boolean => getFieldError(field) !== null,
    [getFieldError]
  );

  /** Update a single field value. */
  const handleChange = useCallback(
    (field: keyof T) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setValues((prev) => ({ ...prev, [field]: e.target.value }));
      },
    []
  );

  /** Set a single field value directly. */
  const setValue = useCallback(
    (field: keyof T, value: string) => {
      setValues((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  /** Mark a field as touched (typically on blur). */
  const handleBlur = useCallback(
    (field: string) => () => {
      setTouched((prev) => ({ ...prev, [field]: true }));
    },
    []
  );

  /** Form submit handler — validates all fields, then calls onSubmit if valid. */
  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitAttempted(true);

      // Touch all fields to reveal any remaining errors
      const allTouched: Record<string, boolean> = {};
      for (const key of Object.keys(schema)) {
        allTouched[key] = true;
      }
      setTouched(allTouched);

      const currentErrors = validateForm(values, schema);
      if (isFormValid(currentErrors)) {
        onSubmit(values);
      }
    },
    [values, schema, onSubmit]
  );

  /** Reset form to initial state. */
  const reset = useCallback(() => {
    setValues(initialValues);
    setTouched({});
    setSubmitAttempted(false);
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    submitAttempted,
    getFieldError,
    hasError,
    handleChange,
    setValue,
    handleBlur,
    handleSubmit,
    reset,
  };
}
