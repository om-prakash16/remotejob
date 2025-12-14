import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ExternalLink, Zap } from "lucide-react"
import Link from "next/link"

export default function RemoteToolsPage() {
    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Header */}
            <header className="bg-muted/30 border-b border-border py-20">
                <div className="container max-w-4xl">
                    <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                    </Link>
                    <div className="space-y-6">
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-200">Tools & Tech</Badge>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground leading-[1.1]">
                            10 Essential Tools for <span className="text-green-600">Peak Productivity</span>
                        </h1>
                        <p className="text-xl text-muted-foreground leading-relaxed">
                            The right software stack makes remote work feel seamless. Here are the must-have apps for 2024.
                        </p>
                    </div>
                </div>
            </header>

            {/* Content */}
            <article className="container max-w-3xl py-16 space-y-12">

                <p className="text-xl leading-relaxed text-muted-foreground">
                    We surveyed 500+ remote workers to find out which tools they literally cannot live without. Here is the definitive list.
                </p>

                <div className="space-y-12">
                    {/* Tool 1 */}
                    <div className="flex gap-6 items-start">
                        <div className="bg-blue-100 p-4 rounded-2xl">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg" alt="Slack" className="w-12 h-12" />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center gap-3">
                                <h3 className="text-2xl font-bold">1. Slack</h3>
                                <Badge variant="outline">Communication</Badge>
                            </div>
                            <p className="text-muted-foreground leading-relaxed">
                                The digital HQs. It replaces email for internal comms. Essential for quick syncs, huddles, and staying in the loop without endless meetings.
                            </p>
                        </div>
                    </div>

                    {/* Tool 2 */}
                    <div className="flex gap-6 items-start">
                        <div className="bg-blue-50 p-4 rounded-2xl">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png" alt="Notion" className="w-12 h-12" />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center gap-3">
                                <h3 className="text-2xl font-bold">2. Notion</h3>
                                <Badge variant="outline">Knowledge Base</Badge>
                            </div>
                            <p className="text-muted-foreground leading-relaxed">
                                The all-in-one workspace. Use it for documentation, project tracking, wikis, and personal notes. It's the brain of many remote companies.
                            </p>
                        </div>
                    </div>

                    {/* Tool 3 */}
                    <div className="flex gap-6 items-start">
                        <div className="bg-blue-500 p-4 rounded-2xl flex items-center justify-center">
                            <span className="text-white font-bold text-2xl">Zm</span>
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center gap-3">
                                <h3 className="text-2xl font-bold">3. Zoom</h3>
                                <Badge variant="outline">Video</Badge>
                            </div>
                            <p className="text-muted-foreground leading-relaxed">
                                Reliable video conferencing. Background noise suppression and stable connection make it the industry standard for sync meetings.
                            </p>
                        </div>
                    </div>

                    <div className="p-8 bg-muted/50 rounded-2xl text-center">
                        <p className="font-medium text-lg mb-4">...and 7 more tools in the full PDF report.</p>
                        <Button className="gap-2">
                            Download Full Report <ExternalLink className="w-4 h-4" />
                        </Button>
                    </div>

                </div>

            </article>
        </div>
    )
}
