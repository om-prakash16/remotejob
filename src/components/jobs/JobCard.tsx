import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { ArrowUpRight } from "lucide-react"

interface Job {
    id: string
    title: string
    company: string
    logo: string
    location: string
    type: string
    salary: string
    postedAt: string
    requirements: string[]
    level: string
    isNew?: boolean
    color?: string
    description?: string
}

export function JobCard({ job }: { job: Job }) {
    return (
        <Link href={`/jobs/${job.id}`} className="block h-full">
            <Card className="group relative h-full min-h-[300px] overflow-hidden border border-zinc-200/50 dark:border-white/10 bg-white/60 dark:bg-black/40 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.05)] dark:shadow-[0_2px_20px_rgba(0,0,0,0.2)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_20px_40px_rgba(120,0,255,0.1)] dark:hover:shadow-[0_20px_40px_rgba(120,0,255,0.2)] hover:border-purple-500/30 dark:hover:border-purple-400/30 rounded-[24px]">

                {/* Visual Flair - Theme Gradient Blobs */}
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-purple-500/10 dark:bg-purple-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-violet-600/10 dark:bg-violet-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Lighting Illusion - Subtle Radial Sweep */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-violet-500/5 to-transparent dark:from-purple-500/10 dark:via-violet-500/10 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Content Container */}
                <div className="relative h-full p-8 flex flex-col justify-between z-10">

                    {/* Top Section */}
                    <div className="space-y-6">
                        {/* Company & Badge */}
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">{job.company}</span>
                            {job.isNew && (
                                <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] px-2.5 py-0.5 font-medium tracking-wide transition-all duration-300 group-hover:shadow-[0_0_12px_rgba(16,185,129,0.15)] group-hover:border-emerald-500/30">
                                    NEW
                                </Badge>
                            )}
                        </div>

                        {/* Title & Info */}
                        <div className="space-y-3">
                            <h3 className="text-2xl font-semibold tracking-tight text-zinc-800 dark:text-zinc-100 group-hover:text-primary dark:group-hover:text-white transition-colors duration-200">
                                {job.title}
                            </h3>

                            {/* Meta Pills */}
                            <div className="flex flex-wrap gap-2">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-100/80 dark:bg-zinc-800/40 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-white/5 group-hover:border-zinc-300 dark:group-hover:border-white/10 transition-colors">
                                    {job.level}
                                </span>
                                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-100/80 dark:bg-zinc-800/40 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-white/5 group-hover:border-zinc-300 dark:group-hover:border-white/10 transition-colors">
                                    {job.salary}
                                </span>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2 group-hover:text-zinc-900 dark:group-hover:text-zinc-300 transition-colors">
                            {job.description || "Join our team to build the future of remote work. We are looking for talented individuals..."}
                        </p>
                    </div>

                    {/* Bottom: Tags & CTA */}
                    <div className="pt-6 mt-auto flex items-end justify-between border-t border-zinc-200/50 dark:border-white/5 group-hover:border-zinc-300/50 dark:group-hover:border-white/10 transition-colors duration-300">
                        <div className="flex gap-2">
                            {job.requirements.slice(0, 2).map((req) => (
                                <span key={req} className="text-[10px] text-zinc-500 dark:text-zinc-500 border border-zinc-200 dark:border-zinc-800 rounded-full px-2 py-1 group-hover:text-zinc-700 dark:group-hover:text-zinc-400 transition-colors">
                                    {req}
                                </span>
                            ))}
                        </div>
                        <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-primary dark:group-hover:text-zinc-100 transition-colors flex items-center gap-1.5 pl-4">
                            Explore Opportunity <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                    </div>
                </div>
            </Card>
        </Link>
    )
}
