import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

export default function FAQPage() {
    return (
        <div className="bg-background min-h-screen py-20">
            <div className="container max-w-3xl space-y-12">
                <div className="text-center space-y-6">
                    <h1 className="text-4xl md:text-5xl font-black text-foreground">Frequently Asked Questions</h1>
                    <p className="text-xl text-muted-foreground">Everything you need to know about GetRemote.</p>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                    <AccordionItem value="item-1" className="bg-card px-6 rounded-xl border border-border">
                        <AccordionTrigger className="text-lg font-bold">Is GetRemote really free?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-lg pb-6">
                            Yes! You can browse listings and filter jobs for free. We offer a Premium plan for advanced features like direct application links and AI resume scoring, but the core search is free.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2" className="bg-card px-6 rounded-xl border border-border">
                        <AccordionTrigger className="text-lg font-bold">Are the jobs verified?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-lg pb-6">
                            Absolutely. We have a strict 2-step verification process. First, our AI scans for red flags. Then, our human team manually reviews each company to ensure they are legitimate and actually hiring.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3" className="bg-card px-6 rounded-xl border border-border">
                        <AccordionTrigger className="text-lg font-bold">Can I apply from anywhere?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-lg pb-6">
                            Most of our listings are "Working from Anywhere" or "Remote-First," but some may have time-zone requirements. We clearly label these on every job card.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4" className="bg-card px-6 rounded-xl border border-border">
                        <AccordionTrigger className="text-lg font-bold">How do I get a refund?</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-lg pb-6">
                            We offer a 7-day money-back guarantee on our Premium plan. If you're not satisfied, just email support@getremote.io and we'll refund you, no questions asked.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>
    )
}
