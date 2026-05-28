interface TextInputProps {
  label: string;
  name: string;
  type?: "text" | "email";
  placeholder?: string;
  required?: boolean;
}

const TextInput = ({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
}: TextInputProps) => {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-semibold text-slate-300 ml-1">
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full focus:bg-white glass-input bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-0 focus:border-primary focus:shadow-[0_0_0_2px_rgba(124,92,255,0.2)] transition-all"
      />
    </div>
  );
};

export default TextInput;