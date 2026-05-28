import InquiryForm from "../sections/Contact/InquiryForm";

const Contact = () => {
    return (
        <div className="pb-20 pt-[120px]">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6 border border-primary/20">
                        Let's Collaborate
                    </span>
                    <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight text-white">
                        Let's Build Something <span className="text-primary">Great</span> Together.
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Fill out the form below to start our discovery process. Whether it's a new venture or a digital transformation, I'm here to bring your vision to life.
                    </p>
                </div>

                <InquiryForm />
            </div>
        </div>
    );
};

export default Contact;
