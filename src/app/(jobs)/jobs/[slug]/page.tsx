import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MOCK_JOBS } from "@/services/mockData"
import { MapPin, DollarSign, Clock, CalendarDays, ExternalLink, Bookmark, CheckCircle2, Building2, Briefcase, Globe, Zap, Trophy, Lightbulb, FileText, Send } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function JobDetailsPage({ params }: { params: { slug: string } }) {
    // Find job or fallback
    const job = MOCK_JOBS.find(j => j.id === params.slug) || MOCK_JOBS.find(j => j.id === 'job-4') || MOCK_JOBS[0]

    return (
        <div className="container py-8 md:py-12 max-w-7xl">
            {/* Breadcrumb & Header */}
            <div className="space-y-6 mb-8">
                <Link href="/jobs" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                    ← Back to Jobs
                </Link>

                <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16 md:h-20 md:w-20 rounded-xl border border-border shadow-sm">
                            <AvatarImage src={job.logo} alt={job.company} />
                            <AvatarFallback>{job.company[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h2 className="text-lg font-semibold text-primary">{job.company}</h2>
                            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-1">{job.title}</h1>
                        </div>
                    </div>
                    <div className="flex gap-3 w-full md:w-auto">
                        <Button size="lg" className="w-full md:w-auto font-bold shadow-lg shadow-primary/20">
                            Apply on Company Site <ExternalLink className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
                {/* Main Content Column */}
                <div className="space-y-8">

                    {/* Basic Info Card */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-card rounded-2xl border shadow-sm">
                        <div className="space-y-1">
                            <span className="text-muted-foreground text-xs font-bold uppercase tracking-wider">Location</span>
                            <div className="font-semibold flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary" /> {job.location}</div>
                        </div>
                        <div className="space-y-1">
                            <span className="text-muted-foreground text-xs font-bold uppercase tracking-wider">Type</span>
                            <div className="font-semibold flex items-center gap-1.5"><Briefcase className="w-4 h-4 text-purple-500" /> {job.type}</div>
                        </div>
                        <div className="space-y-1">
                            <span className="text-muted-foreground text-xs font-bold uppercase tracking-wider">Salary</span>
                            <div className="font-semibold flex items-center gap-1.5"><DollarSign className="w-4 h-4 text-green-500" /> {job.salary}</div>
                        </div>
                        <div className="space-y-1">
                            <span className="text-muted-foreground text-xs font-bold uppercase tracking-wider">Posted</span>
                            <div className="font-semibold flex items-center gap-1.5"><Clock className="w-4 h-4 text-orange-500" /> {job.postedAt}</div>
                        </div>
                    </div>

                    {/* Description */}
                    <section className="prose dark:prose-invert max-w-none">
                        <p className="text-lg leading-relaxed text-muted-foreground">{job.description}</p>
                    </section>

                    {/* Responsibilities */}
                    {job.responsibilities && (
                        <section className="space-y-4">
                            <h3 className="text-2xl font-bold">Responsibilities</h3>
                            <ul className="space-y-2">
                                {job.responsibilities.map((item, i) => (
                                    <li key={i} className="flex gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* Skills & Requirements */}
                    {job.skills && (
                        <section className="space-y-4">
                            <h3 className="text-2xl font-bold">Skills & Requirements</h3>
                            <ul className="space-y-2">
                                {job.skills.map((item, i) => (
                                    <li key={i} className="flex gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* About Company */}
                    {job.companyBio && (
                        <Card className="bg-muted/30 border-none">
                            <CardHeader>
                                <CardTitle className="text-xl flex items-center gap-2">
                                    <Building2 className="w-5 h-5 text-primary" /> About {job.company}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed">{job.companyBio}</p>
                            </CardContent>
                        </Card>
                    )}

                    {/* Editorial Analysis */}
                    {job.editorialAnalysis && (
                        <section className="space-y-6">
                            <div className="flex items-center gap-2 pb-2 border-b">
                                <Lightbulb className="w-6 h-6 text-yellow-500" />
                                <h3 className="text-2xl font-bold">Editorial Analysis</h3>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h4 className="font-bold text-lg mb-2">The Job in a Nutshell</h4>
                                    <p className="text-muted-foreground">{job.editorialAnalysis.nutshell}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-2">What You'll Actually Do</h4>
                                    <p className="text-muted-foreground">{job.editorialAnalysis.dailyTasks}</p>
                                </div>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="bg-green-50 dark:bg-green-900/10 p-5 rounded-xl border border-green-100 dark:border-green-900/20">
                                        <h4 className="font-bold text-green-700 dark:text-green-400 mb-2 flex items-center gap-2">
                                            <Trophy className="w-4 h-4" /> Positive Indicators
                                        </h4>
                                        <p className="text-sm text-green-800 dark:text-green-200">{job.editorialAnalysis.pros}</p>
                                    </div>
                                    <div className="bg-orange-50 dark:bg-orange-900/10 p-5 rounded-xl border border-orange-100 dark:border-orange-900/20">
                                        <h4 className="font-bold text-orange-700 dark:text-orange-400 mb-2 flex items-center gap-2">
                                            <Zap className="w-4 h-4" /> Considerations
                                        </h4>
                                        <p className="text-sm text-orange-800 dark:text-orange-200">{job.editorialAnalysis.cons}</p>
                                    </div>
                                </div>
                                <div className="text-xs text-muted-foreground italic text-right">Written by GetRemote Editors</div>
                            </div>
                        </section>
                    )}

                    {/* Growth Opportunities */}
                    {job.growthOpportunities && (
                        <Card className="border-primary/20 bg-primary/5">
                            <CardHeader>
                                <CardTitle className="text-xl flex items-center gap-2 text-primary">
                                    <Trophy className="w-5 h-5" /> Growth Opportunities
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <h4 className="font-semibold mb-1">Skills You'll Develop</h4>
                                    <p className="text-muted-foreground text-sm">{job.growthOpportunities.skills}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-1">Where This Could Lead</h4>
                                    <p className="text-muted-foreground text-sm">{job.growthOpportunities.careerPath}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-1">Career Assets You'll Build</h4>
                                    <p className="text-muted-foreground text-sm">{job.growthOpportunities.assets}</p>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Application Guide */}
                    {job.applicationGuide && (
                        <section className="space-y-4">
                            <div className="flex items-center gap-2 pb-2 border-b">
                                <FileText className="w-6 h-6 text-blue-500" />
                                <h3 className="text-2xl font-bold">Application Guide</h3>
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-bold mb-2">Optimize Your Resume</h4>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{job.applicationGuide.resumeTips}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold mb-2">How to Stand Out</h4>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{job.applicationGuide.standoutTips}</p>
                                </div>
                            </div>
                        </section>
                    )}

                </div>

                {/* Sidebar Column */}
                <div className="space-y-6">
                    {/* Apply Card */}
                    <Card className="sticky top-24 shadow-md border-primary/10">
                        <CardContent className="p-6 space-y-4">
                            <Button className="w-full text-lg h-12 font-bold bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 shadow-xl shadow-primary/20">
                                Apply Now <ExternalLink className="ml-2 h-4 w-4" />
                            </Button>
                            <Button variant="outline" className="w-full">
                                <Bookmark className="ml-2 h-4 w-4" /> Save Job
                            </Button>
                            <p className="text-xs text-muted-foreground text-center">
                                You can apply from India. <br />
                                <span className="text-primary font-medium">Remote-first role.</span>
                            </p>
                        </CardContent>
                    </Card>

                    {/* Remote Readiness */}
                    {job.remoteReadiness && (
                        <Card>
                            <CardHeader className="pb-3 border-b">
                                <CardTitle className="text-base flex items-center gap-2">
                                    <Globe className="w-4 h-4 text-blue-500" /> Remote Readiness
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 space-y-4 text-sm">
                                <div>
                                    <span className="block text-muted-foreground text-xs uppercase font-bold tracking-wider mb-1">Perks</span>
                                    <p className="text-foreground">{job.remoteReadiness.perks}</p>
                                </div>
                                <div>
                                    <span className="block text-muted-foreground text-xs uppercase font-bold tracking-wider mb-1">Estimated Base</span>
                                    <p className="text-foreground">{job.remoteReadiness.base}</p>
                                </div>
                                <div>
                                    <span className="block text-muted-foreground text-xs uppercase font-bold tracking-wider mb-1">Time Zone</span>
                                    <p className="text-foreground">{job.remoteReadiness.timeZone}</p>
                                </div>
                                <div>
                                    <span className="block text-muted-foreground text-xs uppercase font-bold tracking-wider mb-1">Compensation</span>
                                    <p className="text-muted-foreground">{job.remoteReadiness.compensation}</p>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Job Summary */}
                    <Card>
                        <CardHeader className="pb-3 border-b">
                            <CardTitle className="text-base flex items-center gap-2">
                                <Briefcase className="w-4 h-4 text-purple-500" /> Job Summary
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-4 text-sm">
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Company</span>
                                <span className="font-semibold">{job.company}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Level</span>
                                <span className="font-semibold">{job.level}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Type</span>
                                <span className="font-semibold">{job.type}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Industry</span>
                                <span className="font-semibold">{job.industry || "Tech"}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground">Posted</span>
                                <span className="font-semibold">{job.postedAt}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="text-xs text-center text-muted-foreground">
                        © 2025 GetRemote. All Rights Reserved.
                    </div>

                </div>
            </div>
        </div>
    )
}
