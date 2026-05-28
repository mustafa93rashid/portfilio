interface RadioOption {
  label: string;
  value: string;
}

interface RadioCardsGroupProps {
  label: string;
  name: string;
  options: RadioOption[];
  defaultValue?: string;
}

const RadioCardsGroup = ({
  label,
  name,
  options,
  defaultValue,
}: RadioCardsGroupProps) => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-slate-300 ml-1">{label}</label>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
        {options.map((option) => (
          <label key={option.value} className="cursor-pointer group">
            <input
              type="radio"
              name={name}
              value={option.value}
              defaultChecked={defaultValue === option.value}
              className="peer hidden"
            />

            <div className="glass-input bg-white/5 border border-white/10 peer-checked:bg-primary peer-checked:border-primary peer-checked:text-white text-center py-3 rounded-xl text-sm font-medium text-slate-400 group-hover:border-primary/50 transition-all">
              {option.label}
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default RadioCardsGroup;