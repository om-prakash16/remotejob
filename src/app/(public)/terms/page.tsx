export default function TermsPage() {
    return (
        <div className="bg-background min-h-screen py-20">
            <div className="container max-w-4xl space-y-12">
                <div className="space-y-6">
                    <h1 className="text-4xl md:text-5xl font-black text-foreground">Terms & Policy</h1>
                    <p className="text-muted-foreground">Last updated: December 2024</p>
                </div>

                <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
                        <p className="text-muted-foreground">
                            Welcome to GetRemote. By accessing our website, you agree to be bound by these Terms of Service and to use the platform in accordance with these terms, our Privacy Policy, and any additional terms and conditions that may apply to specific sections of the Site or to products and services available through the Site.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">2. Use of Site</h2>
                        <p className="text-muted-foreground">
                            You may use the Site only for lawful purposes. You are prohibited from posting on or transmitting through the Site any unlawful, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, sexually explicit, profane, hateful, racially, ethnically, or otherwise objectionable material of any kind.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">3. Premium Subscriptions</h2>
                        <p className="text-muted-foreground">
                            Fees for our Premium service are non-refundable except as expressly set forth in these Terms. We reserve the right to change our fees at any time.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    )
}
