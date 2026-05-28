import clsx from "clsx";

type TabsProps<T extends string> = {
  tabs: readonly T[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  className?: string;
};

const Tabs = <T extends string>({
  tabs,
  activeTab,
  onTabChange,
  className,
}: TabsProps<T>) => {
  return (
    <div
      className={clsx(
        "flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide md:self-end md:pb-0",
        className
      )}
    >
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onTabChange(tab)}
          className={clsx(
            "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
            activeTab === tab
              ? "bg-primary text-white shadow-lg shadow-primary/20"
              : "border border-border-dark bg-surface-dark text-slate-400 hover:text-white"
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default Tabs;