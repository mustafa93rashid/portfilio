import { UserRound} from "lucide-react";
import type { ComponentType } from "react";

export interface OptionItem {
  label: string;
  value: string;
}

export interface FieldBase {
  id: string;
  name: string;
  label: string;
  type: "text" | "email" | "select" | "textarea" | "radio";
  placeholder?: string;
  required?: boolean;
  colSpan?: "full" | "half";
}

export interface TextField extends FieldBase {
  type: "text" | "email";
}

export interface SelectField extends FieldBase {
  type: "select";
  options: OptionItem[];
}

export interface TextAreaField extends FieldBase {
  type: "textarea";
  rows?: number;
}

export interface RadioField extends FieldBase {
  type: "radio";
  options: OptionItem[];
  defaultValue?: string;
}

export type FormField = TextField | SelectField | TextAreaField | RadioField;

export interface FormSectionData {
  id: string;
  title: string;
  icon: ComponentType<{ className?: string }>;
  fields: FormField[];
}

export const inquiryFormSections: FormSectionData[] = [
  {
    id: "personal-information",
    title: "Personal Information",
    icon: UserRound,
    fields: [
      {
        id: "full-name",
        name: "fullName",
        label: "Full Name",
        type: "text",
        placeholder: "John Doe",
        required: true,
        colSpan: "half",
      },
      {
        id: "email-address",
        name: "email",
        label: "Email Address",
        type: "email",
        placeholder: "john@example.com",
        required: true,
        colSpan: "half",
      },
      {
        id: "company",
        name: "company",
        label: "Company (Optional)",
        type: "text",
        placeholder: "Your Company Name",
        colSpan: "full",
      },
    ],
  },
  {
    id: "project-details",
    title: "Project Details",
    icon: UserRound,
    fields: [
      {
        id: "project-type",
        name: "projectType",
        label: "Project Type",
        type: "select",
        required: true,
        colSpan: "half",
        options: [
          { label: "Select Project Type", value: "" },
          { label: "Web App Development", value: "web-app-development" },
          { label: "E-commerce Platform", value: "e-commerce-platform" },
          { label: "Marketing Website", value: "marketing-website" },
          { label: "UI/UX Design", value: "ui-ux-design" },
        ],
      },
      {
        id: "budget-range",
        name: "budgetRange",
        label: "Budget Range",
        type: "select",
        required: true,
        colSpan: "half",
        options: [
          { label: "Select Budget", value: "" },
          { label: "$5k - $10k", value: "5k-10k" },
          { label: "$10k - $25k", value: "10k-25k" },
          { label: "$25k - $50k", value: "25k-50k" },
          { label: "$50k+", value: "50k-plus" },
        ],
      },
      {
        id: "estimated-timeline",
        name: "timeline",
        label: "Estimated Timeline",
        type: "radio",
        required: true,
        colSpan: "full",
        defaultValue: "undecided",
        options: [
          { label: "1-2 Months", value: "1-2-months" },
          { label: "3-4 Months", value: "3-4-months" },
          { label: "6+ Months", value: "6-plus-months" },
          { label: "Undecided", value: "undecided" },
        ],
      },
    ],
  },
  {
    id: "project-brief",
    title: "Project Brief",
    icon: UserRound,
    fields: [
      {
        id: "project-brief-description",
        name: "projectBrief",
        label: "Describe your project and goals",
        type: "textarea",
        rows: 6,
        required: true,
        colSpan: "full",
        placeholder:
          "Tell me about what you're looking to build, your target audience, and any specific challenges you're facing...",
      },
    ],
  },
];

export const inquiryFormSubmit = {
  buttonText: "Submit Inquiry",
  helperText: "Expect a response within 24-48 business hours.",
    icon: UserRound,
};