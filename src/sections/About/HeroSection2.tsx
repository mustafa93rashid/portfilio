
const HeroSection = () => {
  return (
    <section className="flex flex-col gap-12 md:flex-row items-center pt-[120px]">
      
      {/* Left Content */}
      <div className="flex flex-col gap-6 flex-1">
        
        {/* Availability Badge */}
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Available for new projects
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-black leading-[1.1] tracking-tight">
          Strategic Design,
          <br />
          <span className="text-primary drop-shadow-sm">
            Scalable Code.
          </span>
        </h1>

        {/* Description */}
        <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
          I'm Mustafa Rashid, a UI/UX Designer and Frontend web developer based in Iraq.
          I specialize in building websites that aren't just beautiful,
          but are engineered to achieve high-impact business results.
        </p>

        {/* Buttons */}


          <button className="w-fit flex items-center justify-center rounded-lg h-12 px-8 border border-white/20 hover:bg-white/5 transition-colors text-slate-200">
            Download CV
          </button>
      </div>

      {/* Image */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-end">
        <div className="relative group">
          
          <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-3xl group-hover:bg-primary/30 transition-all duration-500"></div>

          <div className="relative w-[300px] h-[400px] md:w-[380px] md:h-[500px] rounded-2xl overflow-hidden glass-card p-2 border-white/10">
            <div
              className="w-full h-full rounded-xl bg-center bg-cover grayscale hover:grayscale-0 transition-all duration-500"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAZz1Q9pLbs-CQo9HEFE1pTCCHfP8WM8tIVT0BjKrfa6IhS2u0LSaa_ZtfqkxoAXlRh79bIlMNiONX1PAoCDmZ82azs2SC3haf8dPwEmmxS9WPQlXBecuNplvN4AjyL_1UyOgPunZWpgTGk61OqRJrzzlThKuBkQVpqlI-wyotqbmsNIegqeF5UYBQxifV0R3jJQAefAhpXlzOqrpeeF6yEy0971mZ8c5A-cD0bPedM4UeFiRbR9mZitkEs_CwWF4o257Cm7g-XyaOy")',
              }}
            />
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;