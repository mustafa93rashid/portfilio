import GenericCard from "../../components/GenericCard";
import { servicesData } from "../../data/servicesData";

const ServicesSection = () => {
  return (
    <section className="w-full max-w-[1400px]">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {servicesData.map((item) => {
          const Icon = item.icon;

          return (
            <GenericCard
              key={item.id}
              icon={<Icon size={28} />}
              title={item.title}
              description={item.description}
              tags={item.tags}
            />
          );
        })}
      </div>
    </section>
  );
};

export default ServicesSection;