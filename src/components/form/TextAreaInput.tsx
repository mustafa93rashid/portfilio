interface TextAreaInputProps {
  label: string;
  name: string;
  placeholder?: string;
  rows?: number;
  required?: boolean;
}

const TextAreaInput = ({
  label,
  name,
  placeholder,
  rows = 6,
  required = false,
}: TextAreaInputProps) => {
  return (
    <div className="space-y-4">
      <label htmlFor={name} className="text-sm font-semibold text-slate-300 ml-1">
        {label}
      </label>

      <textarea
        id={name}
        name={name}
        rows={rows}
        placeholder={placeholder}
        required={required}
        className="w-full focus:bg-white  glass-input bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-0 focus:bg-white/10 focus:border-primary focus:shadow-[0_0_0_2px_rgba(124,92,255,0.2)] resize-none transition-all"
      />
    </div>
  );
};

export default TextAreaInput;