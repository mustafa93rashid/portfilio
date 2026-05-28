import SectionTitle from '../components/SectionTitle';

const TermsOfService = () => {
    return (
        <div className="flex-grow w-full relative min-h-screen">
            <main className="relative z-10 mx-auto max-w-4xl px-6 py-24 lg:px-10 lg:py-32">

                <div className="mb-16">
                    <SectionTitle
                        subtitle="Legal"
                        title="Terms of Service"
                        align="left"
                        className="mb-8"
                    />
                    <p className="text-slate-400">Last updated: March 25, 2026</p>
                </div>

                <div className="prose prose-invert prose-slate max-w-none">

                    <h2>Acceptance of Terms</h2>
                    <p>
                        By accessing and using this website, you agree to comply with and be bound by these Terms of Service.
                        If you do not agree with any part of these terms, you should not use this website.
                    </p>

                    <h2>Purpose of the Website</h2>
                    <p>
                        This website is a personal portfolio owned and operated by Mustafa Rashid.
                        It is intended to showcase projects, skills, and professional services in web development and UI/UX design.
                    </p>

                    <h2>Intellectual Property</h2>
                    <p>
                        All content on this website, including but not limited to code, designs, text, graphics, and projects,
                        is the intellectual property of Mustafa Rashid unless otherwise stated.
                    </p>
                    <p>
                        You may not copy, reproduce, distribute, or use any content for commercial purposes without prior written permission.
                    </p>

                    <h2>User Conduct</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>You agree to use this website only for lawful purposes.</li>
                        <li>You must not attempt to gain unauthorized access to any part of the website.</li>
                        <li>You must not misuse the website or interfere with its normal operation.</li>
                    </ul>

                    <h2>External Links</h2>
                    <p>
                        This website may contain links to third-party websites.
                        I am not responsible for the content or practices of those external sites.
                    </p>

                    <h2>Disclaimer</h2>
                    <p>
                        The content on this website is provided for informational and professional presentation purposes only.
                        While I strive for accuracy, I do not guarantee that all information is complete or up to date.
                    </p>

                    <h2>Limitation of Liability</h2>
                    <p>
                        I shall not be held liable for any damages or losses resulting from your use of this website.
                    </p>

                    <h2>Changes to Terms</h2>
                    <p>
                        I may update these Terms of Service at any time without prior notice.
                        Continued use of the website after changes means you accept the updated terms.
                    </p>

                </div>
            </main>
        </div>
    );
};

export default TermsOfService;