import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, BookOpen, FileText, Video } from "lucide-react"
import Link from "next/link"

export default function ResourcesPage() {
    return (
        <div className="bg-background min-h-screen pb-20">
            <section className="py-20 bg-muted/30 border-b border-border">
                <div className="container max-w-4xl text-center space-y-6">
                    <h1 className="text-5xl font-black text-foreground">Resources</h1>
                    <p className="text-xl text-muted-foreground">Guides, tools, and tips to supercharge your remote career.</p>
                </div>
            </section>

            <div className="container py-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                    {
                        title: "Resume Guide",
                        desc: "Optimize your CV for remote roles.",
                        icon: FileText,
                        href: "/resources/resume-guide",
                        color: "text-blue-500 bg-blue-50"
                    },
                    {
                        title: "Interview Tips",
                        desc: "Master the virtual interview.",
                        icon: Video,
                        href: "/resources/interview-tips",
                        color: "text-purple-500 bg-purple-50"
                    },
                    {
                        title: "Remote Tools",
                        desc: "The essential software stack.",
                        icon: BookOpen,
                        href: "/resources/remote-tools",
                        color: "text-green-500 bg-green-50"
                    }
                ].map((item, i) => (
                    <Link key={i} href={item.href}>
                        <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-border">
                            <CardContent className="p-8 space-y-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold text-foreground">{item.title}</h3>
                                <p className="text-muted-foreground">{item.desc}</p>
                                <div className="text-primary font-bold flex items-center mt-4">Read Now <ArrowRight className="w-4 h-4 ml-2" /></div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}
