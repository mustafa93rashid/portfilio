interface SelectOption {
  label: string;
  value: string;
}

interface SelectInputProps {
  label: string;
  name: string;
  options: SelectOption[];
  required?: boolean;
}

const SelectInput = ({
  label,
  name,
  options,
  required = false,
}: SelectInputProps) => {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-semibold text-slate-300 ml-1">
        {label}
      </label>

      <select
        id={name}
        name={name}
        required={required}
        defaultValue=""
        className="w-full glass-input bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-slate-600 focus:text-white appearance-none focus:outline-none focus:ring-0 focus:bg-white/10 focus:border-primary focus:shadow-[0_0_0_2px_rgba(124,92,255,0.2)] transition-all cursor-pointer"
      >
        {options.map((option) => (
          <option
            key={option.value || option.label}
            value={option.value}
            className="bg-[#161616] text-white"
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectInput;