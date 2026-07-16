export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationError {
  field: keyof ContactFormData;
  message: string;
}

export function validateContactForm(data: Partial<ContactFormData>): {
  isValid: boolean;
  errors: ValidationError[];
  validatedData?: ContactFormData;
} {
  const errors: ValidationError[] = [];
  
  // 1. Required fields and whitespace check
  const name = (data.name || "").trim();
  const email = (data.email || "").trim();
  const subject = (data.subject || "").trim();
  const message = (data.message || "").trim();

  if (!name) {
    errors.push({ field: "name", message: "Name is required." });
  }

  if (!email) {
    errors.push({ field: "email", message: "Email is required." });
  } else {
    // 2. Email format validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      errors.push({ field: "email", message: "Please provide a valid email address." });
    }
  }

  if (!subject) {
    errors.push({ field: "subject", message: "Subject is required." });
  }

  if (!message) {
    errors.push({ field: "message", message: "Message is required." });
  } else if (message.length > 5000) {
    // 3. Message length limit
    errors.push({
      field: "message",
      message: "Message must not exceed 5000 characters.",
    });
  }

  if (errors.length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: [],
    validatedData: { name, email, subject, message },
  };
}
