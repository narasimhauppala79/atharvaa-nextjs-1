"use server";

const INTEREST_OPTIONS = new Set([
  "Technology Consulting",
  "AI & Innovation",
  "Talent Solutions",
  "Cost Intelligence",
  "Partnership",
  "Other",
]);

// Google Forms response endpoints and entry IDs are public form identifiers, not credentials.
// Environment variables can override these defaults when the form is replaced.
const DEFAULT_GOOGLE_FORM_CONFIG = {
  actionUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSe61Ax3Za006WAZuMM-FyV8RECp3plnfiQuON8dWKhPxB9CYA/formResponse",
  fields: {
    name: "entry.2086288478",
    email: "entry.1088970990",
    company: "entry.97191385",
    interest: "entry.1110278711",
    message: "entry.78677167",
  },
};

type ContactField = "name" | "email" | "interest" | "message";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
};

function getText(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === "string" ? value.trim() : "";
}

function getGoogleFormConfig() {
  const actionUrl = process.env.GOOGLE_FORM_ACTION_URL || DEFAULT_GOOGLE_FORM_CONFIG.actionUrl;
  const fields = {
    name: process.env.GOOGLE_FORM_FIELD_NAME || DEFAULT_GOOGLE_FORM_CONFIG.fields.name,
    email: process.env.GOOGLE_FORM_FIELD_EMAIL || DEFAULT_GOOGLE_FORM_CONFIG.fields.email,
    company: process.env.GOOGLE_FORM_FIELD_COMPANY || DEFAULT_GOOGLE_FORM_CONFIG.fields.company,
    interest: process.env.GOOGLE_FORM_FIELD_INTEREST || DEFAULT_GOOGLE_FORM_CONFIG.fields.interest,
    message: process.env.GOOGLE_FORM_FIELD_MESSAGE || DEFAULT_GOOGLE_FORM_CONFIG.fields.message,
  };

  if (!actionUrl || !fields.name || !fields.email || !fields.interest || !fields.message) {
    throw new Error("Google Forms environment variables are incomplete.");
  }

  const url = new URL(actionUrl);
  if (
    url.protocol !== "https:" ||
    url.hostname !== "docs.google.com" ||
    !url.pathname.startsWith("/forms/d/") ||
    !url.pathname.endsWith("/formResponse")
  ) {
    throw new Error("GOOGLE_FORM_ACTION_URL is not a valid Google Forms response URL.");
  }

  for (const [label, fieldId] of Object.entries(fields)) {
    if (fieldId && !/^entry\.\d+$/.test(fieldId)) {
      throw new Error(`The Google Forms field ID for ${label} is invalid.`);
    }
  }

  return { actionUrl: url.toString(), fields };
}

export async function submitContactForm(
  _previousState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = getText(formData, "name");
  const email = getText(formData, "email");
  const company = getText(formData, "company");
  const interest = getText(formData, "areaOfInterest");
  const message = getText(formData, "message");
  const website = getText(formData, "website");

  // Silently accept likely bot submissions without forwarding them.
  if (website) {
    return {
      status: "success",
      message: "Thank you, your message has been received. We'll get back to you shortly.",
    };
  }

  const fieldErrors: ContactFormState["fieldErrors"] = {};
  if (!name) fieldErrors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "Enter a valid business email address.";
  }
  if (!INTEREST_OPTIONS.has(interest)) fieldErrors.interest = "Select an area of interest.";
  if (!message) fieldErrors.message = "Enter a message.";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please correct the highlighted fields and try again.",
      fieldErrors,
    };
  }

  try {
    const { actionUrl, fields } = getGoogleFormConfig();
    const googleFormData = new URLSearchParams({
      [fields.name]: name,
      [fields.email]: email,
      [fields.interest]: interest,
      [fields.message]: message,
    });

    if (fields.company) googleFormData.set(fields.company, company);

    const response = await fetch(actionUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: googleFormData.toString(),
      cache: "no-store",
      redirect: "follow",
    });

    if (!response.ok) {
      throw new Error(`Google Forms returned HTTP ${response.status}.`);
    }

    return {
      status: "success",
      message: "Thank you, your message has been received. We'll get back to you shortly.",
    };
  } catch (error) {
    console.error("Contact form submission failed:", error);
    return {
      status: "error",
      message: "We couldn't send your message right now. Please try again in a moment.",
    };
  }
}
