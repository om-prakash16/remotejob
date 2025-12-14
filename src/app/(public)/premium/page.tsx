import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, X } from "lucide-react"

export default function PremiumPage() {
    return (
        <div className="py-24 bg-background">
            <div className="container max-w-5xl">
                <div className="text-center space-y-4 mb-16">
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-4 py-1 text-sm rounded-full pointer-events-none">Simple Pricing</Badge>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">Unlock Your Remote Career</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Access the best database of verified remote jobs. Pay once, use forever.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-start">
                    {/* Free Tier */}
                    <div className="p-8 rounded-3xl border border-border bg-card/50">
                        <div className="space-y-4 mb-8">
                            <h3 className="text-2xl font-bold text-foreground">Free Quest</h3>
                            <div className="text-4xl font-bold text-foreground">₹0</div>
                            <p className="text-muted-foreground">For casual browsers</p>
                        </div>
                        <ul className="space-y-4 mb-8">
                            {[
                                "Access to public job listings",
                                "Basic search filters",
                                "Email newsletter (Weekly)",
                                "Community access"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-muted-foreground">
                                    <CheckCircle2 className="w-5 h-5 text-green-500" /> {item}
                                </li>
                            ))}
                            {[
                                "Verified application links",
                                "Direct HR contacts",
                                "Priority support",
                                "Resume review"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-muted-foreground/50">
                                    <X className="w-5 h-5" /> {item}
                                </li>
                            ))}
                        </ul>
                        <Button variant="outline" className="w-full h-12 text-lg">Current Plan</Button>
                    </div>

                    {/* Pro Tier */}
                    <div className="relative p-8 rounded-3xl border-2 border-primary bg-card shadow-2xl">
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                            Most Popular
                        </div>
                        <div className="space-y-4 mb-8">
                            <h3 className="text-2xl font-bold text-foreground">Career Pro</h3>
                            <div className="flex items-end gap-2">
                                <span className="text-5xl font-bold text-foreground">₹499</span>
                                <span className="text-xl text-muted-foreground mb-1">+ GST</span>
                            </div>
                            <p className="text-blue-600 font-medium">One-time payment. Lifetime access.</p>
                        </div>
                        <ul className="space-y-4 mb-8">
                            {[
                                "Unlimited access to verified jobs",
                                "Direct application links (No agencies)",
                                "AI Resume Scanner",
                                "Exclusive WhatsApp Community",
                                "Salary negotiation scripts",
                                "Priority 24/7 Support"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                                    <CheckCircle2 className="w-5 h-5 text-blue-600" /> {item}
                                </li>
                            ))}
                        </ul>
                        <Button size="lg" className="w-full h-14 text-lg font-bold bg-blue-600 hover:bg-blue-700 shadow-blue-500/25 shadow-lg">Get Started Now</Button>
                        <p className="text-center text-xs text-muted-foreground mt-4">100% Money-back guarantee for 7 days.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
