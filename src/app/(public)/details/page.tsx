import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Zap, Shield, Search, ArrowRight } from "lucide-react"

export default function DetailPage() {
    return (
        <div className="bg-background">
            {/* Hero */}
            <section className="py-20 border-b border-border/50">
                <div className="container max-w-4xl text-center space-y-6">
                    <Badge className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-indigo-200">How it Works</Badge>
                    <h1 className="text-5xl md:text-6xl font-black tracking-tight text-foreground">
                        The World's Most Powerful <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Remote Job Engine</span>
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                        Stop wasting time on LinkedIn and generic boards. We've built a system that finds the 1% of genuine remote roles that actually pay well.
                    </p>
                </div>
            </section>

            {/* Deep Dive */}
            <section className="py-24">
                <div className="container max-w-6xl grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <div className="p-3 bg-blue-50 w-fit rounded-xl">
                            <Zap className="w-8 h-8 text-blue-600" />
                        </div>
                        <h2 className="text-4xl font-bold text-foreground">AI + Human Verification</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Most job boards are 90% spam. We use a proprietary AI model to scan thousands of sources every hour, filtering out:
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Multi-level marketing (MLM) schemes",
                                "Unpaid 'internships' disguised as jobs",
                                "Low-ball offers below market rate",
                                "Data farming listings"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-foreground font-medium p-4 bg-muted/50 rounded-xl border border-border">
                                    <Shield className="w-5 h-5 text-green-600" /> {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="relative aspect-square bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
                        {/* Mock UI of the engine */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 to-slate-900"></div>
                        <div className="p-8 space-y-4 font-mono text-sm text-green-400">
                            <div className="flex gap-2 text-slate-500 border-b border-slate-800 pb-2">
                                <span>TERMINAL</span>
                                <span>--VERIFYING</span>
                            </div>
                            <div>&gt; Scanned source: twitter.com/tech_hiring...</div>
                            <div>&gt; Extracting salary... <span className="text-white">$80,000 - $120,000</span></div>
                            <div>&gt; Verifying domain auth... <span className="text-green-500">PASSED</span></div>
                            <div>&gt; Checking glassdoor reviews... <span className="text-green-500">4.2/5</span></div>
                            <div className="text-blue-400">&gt; STATUS: HIGH QUALITY MATCH FOUND</div>
                            <div className="animate-pulse">_</div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-muted/30 border-y border-border">
                <div className="container max-w-4xl text-center space-y-8">
                    <h2 className="text-3xl font-bold">Ready to stop searching and start applying?</h2>
                    <Button size="lg" className="h-14 px-8 text-lg font-bold rounded-full">
                        Get Premium Access <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                </div>
            </section>
        </div>
    )
}
