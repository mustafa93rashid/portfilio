import SectionTitle from "../../components/SectionTitle"
import { personalImages, personalStats } from "../../data/personalData"
import { SectionWrapper } from "../../components/SectionWarpper";

const PersonalSection = () => {
    return (
        <SectionWrapper>

            {/* Title */}

            <SectionTitle
                subtitle="Personal"
                title="Beyond the Pixels"
                description="Exploring creativity and life outside the code editor."
            />
            <div className="flex flex-col md:flex-row gap-12 items-center w-full">

                {/* Images */}
                <div className="w-full md:w-1/3 grid grid-cols-2 gap-4">
                    {personalImages.map((img) => (
                        <div
                            key={img.id}
                            className="aspect-square rounded-xl bg-center bg-cover hover:scale-[1.02] transition-transform duration-300 border border-white/10 shadow-lg"
                            style={{ backgroundImage: `url(${img.url})` }}
                        />
                    ))}
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col gap-6">

                    <p className="text-slate-400 leading-relaxed text-lg">
                        When I'm not pushing pixels or debugging code, you can find me hiking,
                        perfecting my coffee technique, or contributing to open-source UI libraries.
                    </p>

                    <p className="text-slate-400 leading-relaxed text-lg">
                        I'm a firm believer that great digital design is inspired by the physical world.
                        My hobby in photography has taught me more about composition and light than any textbook.
                    </p>

                    {/* Stats */}
                    <div className="flex flex-wrap gap-8 mt-4 p-6 glass-card bg-[#14141499] backdrop-blur-[16px] rounded-xl border-l-4 border-l-primary">

                        {personalStats.map((stat) => (
                            <div key={stat.id} className="flex flex-col">
                                <span className="text-2xl font-black text-white">
                                    {stat.value}
                                </span>
                                <span className="text-xs text-primary uppercase font-bold tracking-wider">
                                    {stat.label}
                                </span>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </SectionWrapper>
    )
}

export default PersonalSection