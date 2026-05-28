import FormSection from "../../components/form/FormSection";
import TextInput from "../../components/form/TextInput";
import SelectInput from "../../components/form/SelectInput";
import RadioCardsGroup from "../../components/form/RadioCardsGroup";
import TextAreaInput from "../../components/form/TextAreaInput";
import SubmitButton from "../../components/form/SubmitButton";
import {
  inquiryFormSections,
  inquiryFormSubmit,
  type FormField,
} from "../../data/inquiryFormData";

const InquiryForm = () => {
  const renderField = (field: FormField) => {
    switch (field.type) {
      case "text":
      case "email":
        return (
          <TextInput
            label={field.label}
            name={field.name}
            type={field.type}
            placeholder={field.placeholder}
            required={field.required}
          />
        );

      case "select":
        return (
          <SelectInput
            label={field.label}
            name={field.name}
            options={field.options}
            required={field.required}
          />
        );

      case "radio":
        return (
          <RadioCardsGroup
            label={field.label}
            name={field.name}
            options={field.options}
            defaultValue={field.defaultValue}
          />
        );

      case "textarea":
        return (
          <TextAreaInput
            label={field.label}
            name={field.name}
            placeholder={field.placeholder}
            rows={field.rows}
            required={field.required}
          />
        );

      default:
        return null;
    }
  };

  return (
    <form className="space-y-12 px-4 md:px-0">
      {inquiryFormSections.map((section) => (
        <FormSection key={section.id} title={section.title} icon={<section.icon />}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {section.fields.map((field) => (
              <div
                key={field.id}
                className={field.colSpan === "full" ? "md:col-span-2" : ""}
              >
                {renderField(field)}
              </div>
            ))}
          </div>
        </FormSection>
      ))}

      <SubmitButton
        buttonText={inquiryFormSubmit.buttonText}
        helperText={inquiryFormSubmit.helperText}
        icon={<inquiryFormSubmit.icon  />}
      />
    </form>
  );
};

export default InquiryForm;