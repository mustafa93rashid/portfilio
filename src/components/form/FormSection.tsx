import type { ReactNode } from "react";

interface FormSectionProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}

const FormSection = ({ title, icon, children }: FormSectionProps) => {
  return (
    <section className="glass bg-[#161616] border border-white/5 p-8 md:p-10 rounded-3xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/20">
          {typeof icon === "string" ? (
            <span className="material-symbols-outlined">{icon}</span>
          ) : (
            icon
          )}
        </div>

        <h2 className="text-2xl font-bold text-white">{title}</h2>
      </div>

      {children}
    </section>
  );
};

export default FormSection;