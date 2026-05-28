import type { ReactNode } from "react";

interface SubmitButtonProps {
  buttonText: string;
  helperText: string;
  icon?: string | ReactNode;
}

const SubmitButton = ({
  buttonText,
  helperText,
  icon = "send",
}: SubmitButtonProps) => {
  return (
    <div className="pt-4">
      <button
        type="submit"
        className="w-full bg-primary hover:bg-primary/90 text-white py-5 rounded-2xl text-lg font-bold transition-all flex items-center justify-center gap-3 group ring-offset-2 ring-offset-[#0A0A0A] focus:ring-2 ring-primary"
      >
        {buttonText}
        {typeof icon === "string" ? (
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
            {icon}
          </span>
        ) : (
          <span className="group-hover:translate-x-1 transition-transform flex items-center">
            {icon}
          </span>
        )}
      </button>

      <p className="text-center text-slate-500 text-sm mt-6">{helperText}</p>
    </div>
  );
};

export default SubmitButton;