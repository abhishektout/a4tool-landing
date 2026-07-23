// ─── Types ───────────────────────────────────────────────────────────────────

export interface ValidationRule {
  validate: (value: string) => boolean;
  message: string;
}

export type ValidationSchema = Record<string, ValidationRule[]>;
export type ValidationErrors = Record<string, string | null>;

// ─── Schema Runner ───────────────────────────────────────────────────────────

/** Validate a single field against its rules. Returns first failing message or null. */
export function validateField(
  value: string,
  rules: ValidationRule[]
): string | null {
  for (const rule of rules) {
    if (!rule.validate(value)) return rule.message;
  }
  return null;
}

/** Validate all fields in a form. Returns a map of field → error message | null. */
export function validateForm(
  values: Record<string, string>,
  schema: ValidationSchema
): ValidationErrors {
  const errors: ValidationErrors = {};
  for (const field of Object.keys(schema)) {
    errors[field] = validateField(values[field] ?? "", schema[field]);
  }
  return errors;
}

/** Returns true if every error in the map is null (i.e. the form is valid). */
export function isFormValid(errors: ValidationErrors): boolean {
  return Object.values(errors).every((e) => e === null);
}

// ─── Composable Rule Builders ────────────────────────────────────────────────

export const rules = {
  required: (fieldName: string): ValidationRule => ({
    validate: (v) => v.trim().length > 0,
    message: `${fieldName} is required`,
  }),

  minLength: (min: number, fieldName?: string): ValidationRule => ({
    validate: (v) => v.trim().length >= min,
    message: `${fieldName ?? "This field"} must be at least ${min} characters`,
  }),

  maxLength: (max: number, fieldName?: string): ValidationRule => ({
    validate: (v) => v.trim().length <= max,
    message: `${fieldName ?? "This field"} must be at most ${max} characters`,
  }),

  lettersOnly: (fieldName?: string): ValidationRule => ({
    validate: (v) => /^[a-zA-Z\s'-]+$/.test(v.trim()),
    message: `${fieldName ?? "This field"} can only contain letters`,
  }),

  email: (): ValidationRule => ({
    validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    message: "Please enter a valid email address",
  }),

  workEmail: (): ValidationRule => ({
    validate: (v) => {
      const freeProviders = [
        "gmail.com",
        "yahoo.com",
        "hotmail.com",
        "outlook.com",
        "aol.com",
        "icloud.com",
        "mail.com",
        "protonmail.com",
      ];
      const domain = v.trim().split("@")[1]?.toLowerCase();
      return !freeProviders.includes(domain ?? "");
    },
    message: "Please use a work email address",
  }),

  phone: (): ValidationRule => ({
    validate: (v) => {
      const digits = v.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15;
    },
    message: "Please enter a valid phone number (10-15 digits)",
  }),

  passwordStrength: (): ValidationRule => ({
    validate: (v) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(v),
    message:
      "Password must have 8+ chars with uppercase, lowercase & a number",
  }),

  match: (otherValue: () => string, fieldName: string): ValidationRule => ({
    validate: (v) => v === otherValue(),
    message: `Does not match ${fieldName}`,
  }),
};

// ─── Pre-built Schemas ──────────────────────────────────────────────────────

export const signupSchema: ValidationSchema = {
  firstName: [
    rules.required("First name"),
    rules.minLength(2, "First name"),
    rules.lettersOnly("First name"),
  ],
  lastName: [
    rules.required("Last name"),
    rules.minLength(2, "Last name"),
    rules.lettersOnly("Last name"),
  ],
  email: [rules.required("Email"), rules.email()],
  phone: [rules.required("Contact number"), rules.phone()],
};

export const loginSchema: ValidationSchema = {
  email: [rules.required("Email"), rules.email()],
  password: [rules.required("Password"), rules.minLength(8, "Password")],
};

export const footerCTASchema: ValidationSchema = {
  name: [
    rules.required("Full name"),
    rules.minLength(2, "Full name"),
    rules.lettersOnly("Full name"),
  ],
  email: [rules.required("Email"), rules.email()],
  companyName: [rules.required("Company name"), rules.minLength(2, "Company name")],
  phone: [rules.required("Phone number"), rules.phone()],
};
