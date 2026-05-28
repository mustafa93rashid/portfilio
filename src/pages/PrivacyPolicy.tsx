import SectionTitle from '../components/SectionTitle';

const PrivacyPolicy = () => {
    return (
        <div className="flex-grow w-full relative min-h-screen">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#29204b1a_1px,transparent_1px),linear-gradient(to_bottom,#29204b1a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
                <div className="absolute top-[20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/10 blur-[120px]"></div>
                <div className="absolute bottom-[10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary/10 blur-[100px]"></div>
            </div>

            <main className="relative z-10 mx-auto max-w-4xl px-6 py-24 lg:px-10 lg:py-32">
                <div className="mb-16">
                    <SectionTitle
                        subtitle="Legal"
                        title="Privacy Policy"
                        align="left"
                        className="mb-8"
                    />
                    <p className="text-slate-400">Last updated: {new Date().toLocaleDateString()}</p>
                </div>

                <div className="prose prose-invert prose-slate max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-white prose-p:text-slate-300 prose-li:text-slate-300 prose-a:text-primary hover:prose-a:text-primary/80">
                    <h2>Information Collection</h2>
                    <p>
                        We collect information from you when you register on our site, place an order, subscribe to our newsletter,
                        respond to a survey or fill out a form. When ordering or registering on our site, as appropriate, you may
                        be asked to enter your: name, e-mail address, mailing address or phone number.
                    </p>

                    <h2>Use of Information</h2>
                    <p>
                        Any of the information we collect from you may be used in one of the following ways:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>To personalize your experience:</strong> your information helps us to better respond to your individual needs.</li>
                        <li><strong>To improve our website:</strong> we continually strive to improve our website offerings based on the information and feedback we receive from you.</li>
                        <li><strong>To improve customer service:</strong> your information helps us to more effectively respond to your customer service requests and support needs.</li>
                        <li><strong>To send periodic emails:</strong> The email address you provide for order processing, may be used to send you information and updates pertaining to your order.</li>
                    </ul>

                    <h2>Information Protection</h2>
                    <p>
                        We implement a variety of security measures to maintain the safety of your personal information when you
                        place an order or enter, submit, or access your personal information. We offer the use of a secure server.
                        All supplied sensitive/credit information is transmitted via Secure Socket Layer (SSL) technology and then
                        encrypted into our Database to be only accessed by those authorized with special access rights to our systems,
                        and are required to keep the information confidential.
                    </p>

                    <h2>Cookies</h2>
                    <p>
                        Yes. Cookies are small files that a site or its service provider transfers to your computer's hard drive
                        through your Web browser (if you allow) that enables the sites or service providers systems to recognize
                        your browser and capture and remember certain information.
                    </p>

                    <h2>Third Party Disclosure</h2>
                    <p>
                        We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information.
                        This does not include trusted third parties who assist us in operating our website, conducting our business,
                        or servicing you, so long as those parties agree to keep this information confidential. We may also release
                        your information when we believe release is appropriate to comply with the law, enforce our site policies,
                        or protect ours or others rights, property, or safety.
                    </p>
                </div>
            </main>
        </div>
    );
};

export default PrivacyPolicy;
