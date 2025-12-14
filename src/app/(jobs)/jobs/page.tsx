"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { JobCard } from "@/components/jobs/JobCard"
import { useAppStore } from "@/lib/store"
import { Search, SlidersHorizontal, ChevronDown, ArrowRight, X } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Derived options
const CATEGORIES = ["Engineering", "Design", "Product", "Marketing", "Sales", "Finance", "Data Science", "Human Resources", "Customer Success"]
const LEVELS = ["Intern", "Entry Level", "Mid Level", "Senior", "Lead", "Manager"]

export default function JobsPage() {
    const { jobs } = useAppStore()
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
    const [selectedLevel, setSelectedLevel] = useState<string | null>(null)

    // Filter Logic
    const filteredJobs = useMemo(() => {
        return jobs.filter(job => {
            const matchesSearch =
                job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                job.requirements.some(r => r.toLowerCase().includes(searchQuery.toLowerCase()))

            const matchesCategory = selectedCategory
                ? (job.category === selectedCategory)
                : true

            // Note: Since our mock data lacks explicit 'category' field, this might be weak.
            // Better to match exact level.
            const matchesLevel = selectedLevel
                ? job.level.toLowerCase().includes(selectedLevel.toLowerCase().split(' ')[0].toLowerCase()) // Match "Senior" in "Senior"
                : true

            return matchesSearch && matchesCategory && matchesLevel
        })
    }, [searchQuery, selectedCategory, selectedLevel])

    return (
        <div className="min-h-screen bg-neutral-50/50 dark:bg-neutral-950/50 pb-20 relative overflow-hidden">
            {/* Ambient Background Blobs for Glassmorphism */}
            <div className="absolute top-0 -left-64 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/4 -right-64 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/2 w-full h-96 bg-emerald-400/10 rounded-full blur-3xl -translate-x-1/2 pointer-events-none" />

            <div className="container relative pt-16 md:pt-24 pb-8 space-y-12">

                {/* Header */}
                <div className="max-w-3xl">
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-foreground leading-[1.1]">
                        A curated space for <br className="hidden md:block" />
                        interesting remote jobs.
                    </h1>
                </div>

                {/* Search & Filters */}
                <div className="space-y-6">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Search className="h-6 w-6 text-muted-foreground/50 group-focus-within:text-primary transition-colors" />
                        </div>
                        <Input
                            type="search"
                            placeholder="Search by title, keyword..."
                            className="w-full h-20 pl-14 pr-20 text-xl md:text-2xl bg-muted/30 border-2 border-transparent hover:border-border focus:border-primary/20 rounded-2xl shadow-sm transition-all text-foreground placeholder:text-muted-foreground/40"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <div className="absolute inset-y-0 right-4 flex items-center">
                            <Button size="icon" className="h-12 w-12 rounded-xl bg-foreground text-background hover:bg-primary hover:text-primary-foreground shadow-lg transition-all">
                                <ArrowRight className="h-6 w-6" />
                            </Button>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <SlidersHorizontal className="w-4 h-4 text-cyan-500" />
                            <span>Refine search with priority filters</span>
                        </div>
                        <div className="flex gap-2">
                            {/* Category Filter */}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className={`rounded-full h-8 text-xs font-bold border-cyan-100 hover:bg-cyan-100 ${selectedCategory ? 'bg-cyan-100 text-cyan-700' : 'bg-cyan-50 text-cyan-700'}`}>
                                        {selectedCategory || "All Categories"} <ChevronDown className="w-3 h-3 ml-1" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start">
                                    <DropdownMenuItem onClick={() => setSelectedCategory(null)}>All Categories</DropdownMenuItem>
                                    {CATEGORIES.map(cat => (
                                        <DropdownMenuItem key={cat} onClick={() => setSelectedCategory(cat)}>
                                            {cat}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {/* Level Filter */}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className={`rounded-full h-8 text-xs font-bold border-green-100 hover:bg-green-100 ${selectedLevel ? 'bg-green-100 text-green-700' : 'bg-green-50 text-green-700'}`}>
                                        {selectedLevel || "All Levels"} <ChevronDown className="w-3 h-3 ml-1" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="start">
                                    <DropdownMenuItem onClick={() => setSelectedLevel(null)}>All Levels</DropdownMenuItem>
                                    {LEVELS.map(level => (
                                        <DropdownMenuItem key={level} onClick={() => setSelectedLevel(level)}>
                                            {level}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {(selectedCategory || selectedLevel || searchQuery) && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 px-2 text-muted-foreground hover:text-destructive"
                                    onClick={() => { setSearchQuery(""); setSelectedCategory(null); setSelectedLevel(null) }}
                                >
                                    <X className="w-3 h-3 mr-1" /> Clear
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Jobs Grid */}
                <div className="grid md:grid-cols-2 gap-6 pt-8">
                    {filteredJobs.length > 0 ? (
                        filteredJobs.map((job) => (
                            <JobCard key={job.id} job={job} />
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center space-y-4">
                            <div className="text-6xl">🔍</div>
                            <h3 className="text-2xl font-bold text-foreground">No jobs found</h3>
                            <p className="text-muted-foreground">Try adjusting your search or filters.</p>
                            <Button
                                variant="outline"
                                onClick={() => { setSearchQuery(""); setSelectedCategory(null); setSelectedLevel(null) }}
                            >
                                Clear all filters
                            </Button>
                        </div>
                    )}
                </div>

                {filteredJobs.length > 0 && (
                    <div className="flex justify-center pt-12">
                        <Button variant="ghost" size="lg" className="text-muted-foreground hover:text-foreground">
                            Load more jobs...
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}

