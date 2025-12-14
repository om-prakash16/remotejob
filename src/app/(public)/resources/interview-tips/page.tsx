import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Video, Mic, Wifi, LayoutGrid } from "lucide-react"
import Link from "next/link"

export default function InterviewTipsPage() {
    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Header */}
            <header className="bg-muted/30 border-b border-border py-20">
                <div className="container max-w-4xl">
                    <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                    </Link>
                    <div className="space-y-6">
                        <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200">Interview Prep</Badge>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground leading-[1.1]">
                            How to Ace Your <span className="text-purple-600">Remote Interview</span>
                        </h1>
                        <p className="text-xl text-muted-foreground leading-relaxed">
                            Virtual interviews have different rules. Here's your checklist to look professional, confident, and tech-savvy on camera.
                        </p>
                        <div className="flex items-center gap-4 pt-4">
                            <div className="flex items-center gap-2">
                                <img src="https://i.pravatar.cc/150?img=68" alt="Author" className="w-10 h-10 rounded-full border border-border" />
                                <div className="text-sm">
                                    <p className="font-bold text-foreground">Michael Chen</p>
                                    <p className="text-muted-foreground">Technical Recruiter</p>
                                </div>
                            </div>
                            <span className="text-muted-foreground">•</span>
                            <span className="text-sm text-muted-foreground">8 min read</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Content */}
            <article className="container max-w-3xl py-16 space-y-12">

                {/* Tech Check Section */}
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-foreground">1. The Technical Setup</h2>
                    <p className="text-lg text-muted-foreground">
                        Nothing kills an interview faster than technical difficulties. Treat your setup like a pilot checks their plane before takeoff.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="p-6 bg-card border border-border rounded-xl flex items-start gap-4">
                            <Wifi className="w-8 h-8 text-green-500 mt-1" />
                            <div>
                                <h3 className="font-bold text-lg">Internet Stability</h3>
                                <p className="text-muted-foreground text-sm">Use ethernet if possible. Have a mobile hotspot ready as backup.</p>
                            </div>
                        </div>
                        <div className="p-6 bg-card border border-border rounded-xl flex items-start gap-4">
                            <Mic className="w-8 h-8 text-blue-500 mt-1" />
                            <div>
                                <h3 className="font-bold text-lg">Audio Quality</h3>
                                <p className="text-muted-foreground text-sm">Use headphones with a mic. Laptop mics pick up echo and typing noise.</p>
                            </div>
                        </div>
                        <div className="p-6 bg-card border border-border rounded-xl flex items-start gap-4">
                            <Video className="w-8 h-8 text-purple-500 mt-1" />
                            <div>
                                <h3 className="font-bold text-lg">Camera Angle</h3>
                                <p className="text-muted-foreground text-sm">Camera at eye level. Don't look down at the interviewer.</p>
                            </div>
                        </div>
                        <div className="p-6 bg-card border border-border rounded-xl flex items-start gap-4">
                            <LayoutGrid className="w-8 h-8 text-orange-500 mt-1" />
                            <div>
                                <h3 className="font-bold text-lg">Background</h3>
                                <p className="text-muted-foreground text-sm">Clean, uncluttered, and professional. Blur background if necessary.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Soft Skills Section */}
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-foreground">2. Master "Virtual Body Language"</h2>
                    <ul className="space-y-6">
                        <li className="flex gap-4">
                            <div className="text-2xl font-black text-muted-foreground/30">01</div>
                            <div>
                                <h3 className="text-xl font-bold">Look at the Camera, Not the Screen</h3>
                                <p className="text-muted-foreground mt-1">This simulates eye contact. It feels weird, but it builds connection.</p>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="text-2xl font-black text-muted-foreground/30">02</div>
                            <div>
                                <h3 className="text-xl font-bold">Exaggerate Nodding</h3>
                                <p className="text-muted-foreground mt-1">Without physical cues, you need to show you're listening more actively.</p>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Cheat Sheet */}
                <div className="bg-gradient-to-br from-gray-900 to-slate-800 text-white p-8 rounded-2xl shadow-xl">
                    <h3 className="text-2xl font-bold mb-4">💡 The Remote Interview Cheat Sheet</h3>
                    <p className="mb-6 text-slate-300">Keep these sticky notes on your monitor:</p>
                    <ul className="grid gap-3 text-lg font-medium">
                        <li className="flex items-center gap-2">⬜ Smile when you talk</li>
                        <li className="flex items-center gap-2">⬜ Pause before answering (account for lag)</li>
                        <li className="flex items-center gap-2">⬜ Have water nearby</li>
                        <li className="flex items-center gap-2">⬜ "Can you hear me clearly?"</li>
                    </ul>
                </div>

            </article>
        </div>
    )
}
