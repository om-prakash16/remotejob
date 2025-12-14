import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2, FileText, Download } from "lucide-react"
import Link from "next/link"

export default function ResumeGuidePage() {
    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Header */}
            <header className="bg-muted/30 border-b border-border py-20">
                <div className="container max-w-4xl cursor-pointer">
                    <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                    </Link>
                    <div className="space-y-6">
                        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">Resume Guide 2024</Badge>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground leading-[1.1]">
                            The Ultimate Guide to Crafting a <span className="text-blue-600">Remote-Ready Resume</span>
                        </h1>
                        <p className="text-xl text-muted-foreground leading-relaxed">
                            Stop sending generic CVs. Learn exactly what remote-first companies look for and how to pass the 6-second recruiter scan.
                        </p>
                        <div className="flex items-center gap-4 pt-4">
                            <div className="flex items-center gap-2">
                                <img src="https://i.pravatar.cc/150?img=32" alt="Author" className="w-10 h-10 rounded-full border border-border" />
                                <div className="text-sm">
                                    <p className="font-bold text-foreground">Sarah Jenkins</p>
                                    <p className="text-muted-foreground">HR Director @ TechCorp</p>
                                </div>
                            </div>
                            <span className="text-muted-foreground">•</span>
                            <span className="text-sm text-muted-foreground">10 min read</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Content */}
            <article className="container max-w-3xl py-16 space-y-12">

                {/* Introduction */}
                <div className="prose prose-lg dark:prose-invert max-w-none">
                    <p className="text-xl leading-relaxed">
                        When applying for remote roles, your resume needs to do more than just list your experience. It needs to demonstrate your ability to work autonomously, communicate asynchronously, and deliver results without constant supervision.
                    </p>
                </div>

                {/* Key Points */}
                <div className="grid gap-8">
                    <div className="p-8 bg-card border border-border rounded-2xl shadow-sm">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                            <FileText className="w-6 h-6 text-blue-600" />
                        </div>
                        <h2 className="text-2xl font-bold mb-4">1. Highlight "Remote-First" Skills</h2>
                        <p className="text-muted-foreground mb-6">
                            Hiring managers need to know you have the soft skills to survive outside an office. Explicitly mention these keywords:
                        </p>
                        <ul className="grid sm:grid-cols-2 gap-3">
                            {["Asynchronous communication", "Time management", "Self-starter", "Written documentation", "Zoom/Slack proficiency", "Cross-timezone collaboration"].map(skill => (
                                <li key={skill} className="flex items-center gap-2 text-sm font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" /> {skill}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold text-foreground">2. Quantify Your Impact</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Remote companies care about output, not hours worked. Use numbers to prove your value.
                        </p>
                        <div className="bg-muted/50 p-6 rounded-xl border-l-4 border-blue-500 italic">
                            <span className="text-red-500 font-bold block mb-1">Bad:</span> "Responsible for managing sales leads."
                            <br /><br />
                            <span className="text-green-600 font-bold block mb-1">Good:</span> "Managed sales pipeline using Salesforce, increasing conversion rate by 15% in Q3 while working 100% remotely."
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold text-foreground">3. Tools & Tech Stack</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Show that you can hit the ground running. Create a dedicated "Technology" section listing tools like:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground text-lg">
                            <li><strong>Collaboration:</strong> Slack, Microsoft Teams, Discord</li>
                            <li><strong>Project Management:</strong> Jira, Trello, Asana, Notion</li>
                            <li><strong>Video Conferencing:</strong> Zoom, Google Meet</li>
                            <li><strong>Industry Specific:</strong> Figma (Design), GitHub (Dev), HubSpot (Sales)</li>
                        </ul>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-blue-600 text-white p-10 rounded-3xl text-center space-y-6">
                    <h3 className="text-3xl font-bold">Want a ready-to-use template?</h3>
                    <p className="text-blue-100 text-lg max-w-xl mx-auto">
                        We've designed a resume template specifically optimized for ATS scanners and remote hiring managers.
                    </p>
                    <Button variant="secondary" size="lg" className="h-14 px-8 text-blue-700 font-bold">
                        <Download className="w-5 h-5 mr-2" /> Download Free Template
                    </Button>
                </div>

            </article>
        </div>
    )
}
