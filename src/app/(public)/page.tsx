"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Star, PlayCircle, ArrowRight, Search, CheckCircle2, Briefcase, Building2, Zap, ScanEye, Handshake, Globe2, Headphones, Rocket, Award } from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const stagger = {
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
}

export default function LandingPage() {
    const [index, setIndex] = useState(0);
    const words = [
        { first: "Job", second: "Vacancies", color: "text-blue-600" },
        { first: "Dream", second: "Careers", color: "text-purple-600" },
        { first: "Tech", second: "Roles", color: "text-indigo-600" },
        { first: "Global", second: "Gigs", color: "text-pink-600" }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % words.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col min-h-screen font-sans text-foreground overflow-hidden">

            {/* Hero Section */}
            <section className="relative container pt-10 pb-16 md:pt-16 md:pb-24 lg:pt-20 lg:pb-32">
                {/* VectorShift Hero Gradient Background */}
                <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
                    {/* Primary Purple Glow (Left-Center) */}
                    <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-purple-600/20 dark:bg-purple-600/30 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-70 animate-pulse-slow" />

                    {/* Secondary Blue Glow (Right-Bottom) */}
                    <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-500/20 dark:bg-blue-600/20 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen opacity-60" />

                    {/* Central Highlight */}
                    <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[500px] h-[500px] bg-indigo-500/10 dark:bg-indigo-500/10 rounded-full blur-[80px]" />
                </div>

                <div className="flex flex-col items-center text-center max-w-5xl mx-auto z-10 relative">
                    {/* Centered Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="space-y-8"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50/50 border border-blue-100/50 backdrop-blur-sm text-blue-700 text-sm font-bold shadow-sm mb-4 ring-1 ring-blue-500/10 mx-auto">
                            <CheckCircle2 className="w-4 h-4 text-blue-600" />
                            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">#1 Verified Platform</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mb-6 drop-shadow-xl">
                            Unlock Your <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 pb-1 inline-block">
                                Dream Remote
                            </span> <br />
                            Career
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-medium">
                            Welcome to <strong>GetRemote</strong>, the <strong>#1 platform</strong> for Indians seeking remote work. We connect you with <strong>10,000+</strong> genuine work-from-home opportunities at top global companies.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4 pt-4">
                            <Link href="/jobs">
                                <Button size="lg" className="rounded-full px-12 h-16 text-xl font-bold shadow-xl shadow-blue-600/20 transition-all hover:scale-105 hover:shadow-blue-600/40 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 border-0">
                                    Find Remote Jobs 🚀
                                </Button>
                            </Link>
                        </div>
                        <div className="flex flex-col items-center gap-4 text-sm font-medium text-muted-foreground pt-8">
                            <div className="flex -space-x-4 justify-center">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-12 h-12 rounded-full border-[3px] border-background bg-muted overflow-hidden shadow-sm">
                                        <img src={`https://i.pravatar.cc/100?img=${i + 15}`} alt="user" className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                                </div>
                                <span>Trusted by 100k+ job seekers</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-muted/30 border-y border-border py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-50/50 to-transparent opacity-50"></div>
                <div className="container relative">
                    <motion.div
                        variants={stagger}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
                    >
                        {[
                            { label: "Active remote jobs", value: "10k+", icon: Briefcase, color: "text-blue-600" },
                            { label: "Companies hiring", value: "5k+", icon: Building2, color: "text-purple-600" },
                            { label: "New jobs weekly", value: "2k+", icon: Zap, color: "text-amber-500" }
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                className="group relative p-8 rounded-3xl bg-background border border-border/50 hover:border-purple-500/30 shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden"
                            >
                                {/* Gradient Effects */}
                                <div className="absolute -right-20 -top-20 w-48 h-48 bg-purple-500/10 dark:bg-purple-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                <div className="absolute -left-20 -bottom-20 w-48 h-48 bg-violet-600/10 dark:bg-violet-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                <div className="relative z-10">
                                    <div className={`w-14 h-14 mx-auto mb-6 rounded-2xl bg-muted flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                                        <stat.icon className="w-7 h-7" />
                                    </div>
                                    <h3 className="text-5xl lg:text-6xl font-black tracking-tighter mb-2 bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground group-hover:from-primary group-hover:to-blue-600 transition-all duration-300">
                                        {stat.value}
                                    </h3>
                                    <p className="text-lg font-bold text-muted-foreground group-hover:text-foreground transition-colors">{stat.label}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="container py-24">
                <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-4 py-1 text-sm rounded-full">Why Choose Us</Badge>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">Revolutionizing functionality for remote workers.</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                    {[
                        {
                            title: "First-Mover Advantage",
                            tagline: "Be the first applicant ⚡",
                            desc: "Our advanced AI engine scans the web 24/7 to identify hidden opportunities before they reach major job boards.",
                            icon: ScanEye,
                            color: "bg-blue-50 text-blue-600"
                        },
                        {
                            title: "Direct Hiring Access",
                            tagline: "Skip the agency 🚫",
                            desc: "Apply directly to hiring managers at vetted global companies, bypassing agencies and middle-men recruiters.",
                            icon: Handshake,
                            color: "bg-purple-50 text-purple-600"
                        },
                        {
                            title: "High-Volume Curation",
                            tagline: "1000+ New Weekly Jobs 📈",
                            desc: "We aggregate over 1,000 verified listings weekly from company career pages, LinkedIn, and exclusive networks.",
                            icon: Globe2,
                            color: "bg-green-50 text-green-600"
                        },
                        {
                            title: "Dedicated Career Success",
                            tagline: "Expert Support 24/7 🤝",
                            desc: "Get expert guidance on resume optimization, interview prep, and salary negotiation to land your dream offer.",
                            icon: Headphones,
                            color: "bg-orange-50 text-orange-600"
                        }
                    ].map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full bg-card border border-border shadow-sm hover:shadow-[0_20px_40px_rgba(139,92,246,0.1)] hover:border-purple-500/30 transition-all duration-300 group overflow-hidden relative">
                                {/* Gradient Effects */}
                                <div className="absolute -right-20 -top-20 w-64 h-64 bg-purple-500/10 dark:bg-purple-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-violet-600/10 dark:bg-violet-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                                <CardContent className="p-10 space-y-6 relative z-10">
                                    <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300 shadow-sm border border-white/50`}>
                                        <feature.icon className="w-8 h-8" />
                                    </div>
                                    <div className="space-y-3">
                                        <Badge variant="secondary" className="mb-2 font-medium bg-background text-muted-foreground border-border">{feature.tagline}</Badge>
                                        <h3 className="text-2xl font-bold text-foreground">{feature.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed text-lg">
                                            {feature.desc}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Trusted Companies */}
            <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 to-slate-900"></div>
                <div className="container relative z-10 space-y-12">
                    <div className="text-center space-y-4">
                        <Badge className="bg-slate-800 text-slate-200 hover:bg-slate-700 border-slate-700 px-4 py-1.5 text-sm rounded-full pointer-events-none">Global Opportunities</Badge>
                        <p className="text-3xl md:text-4xl font-bold tracking-tight text-white">Join talent from great companies</p>
                    </div>

                    {/* Marquee Animation */}
                    <div className="relative flex overflow-hidden mask-linear-fade">
                        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-slate-900 to-transparent z-10"></div>
                        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-slate-900 to-transparent z-10"></div>

                        <motion.div
                            className="flex items-center gap-16 md:gap-32 whitespace-nowrap py-4"
                            animate={{ x: [0, -1000] }}
                            transition={{
                                x: {
                                    repeat: Infinity,
                                    repeatType: "loop",
                                    duration: 25,
                                    ease: "linear"
                                }
                            }}
                        >
                            {/* First Loop */}
                            {[1, 2].map((iter) => (
                                <div key={iter} className="flex items-center gap-16 md:gap-32">
                                    <span className="text-4xl font-bold flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-300 cursor-pointer">
                                        amazon
                                    </span>
                                    <span className="text-3xl font-bold flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-300 cursor-pointer">
                                        <div className="w-5 h-5 bg-white grid grid-cols-2 gap-px p-px">
                                            <div className="bg-orange-500"></div><div className="bg-green-500"></div><div className="bg-blue-500"></div><div className="bg-yellow-500"></div>
                                        </div>
                                        Microsoft
                                    </span>
                                    <span className="text-3xl font-bold text-white/50 hover:text-white transition-colors duration-300 cursor-pointer">Google</span>
                                    <span className="text-2xl font-bold text-green-500/50 hover:text-green-500 transition-colors duration-300 cursor-pointer">Schneider</span>
                                    <span className="text-3xl font-serif tracking-widest text-blue-400/50 hover:text-blue-400 transition-colors duration-300 cursor-pointer">IBM</span>
                                    <span className="text-3xl font-bold text-blue-500/50 hover:text-blue-500 transition-colors duration-300 cursor-pointer">PHILIPS</span>
                                </div>
                            ))}
                            {/* Duplicates for seamless loop */}
                            <div className="flex items-center gap-16 md:gap-32">
                                <span className="text-4xl font-bold flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-300 cursor-pointer">
                                    amazon
                                </span>
                                <span className="text-3xl font-bold flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-300 cursor-pointer">
                                    <div className="w-5 h-5 bg-white grid grid-cols-2 gap-px p-px">
                                        <div className="bg-orange-500"></div><div className="bg-green-500"></div><div className="bg-blue-500"></div><div className="bg-yellow-500"></div>
                                    </div>
                                    Microsoft
                                </span>
                                <span className="text-3xl font-bold text-white/50 hover:text-white transition-colors duration-300 cursor-pointer">Google</span>
                                <span className="text-2xl font-bold text-green-500/50 hover:text-green-500 transition-colors duration-300 cursor-pointer">Schneider</span>
                                <span className="text-3xl font-serif tracking-widest text-blue-400/50 hover:text-blue-400 transition-colors duration-300 cursor-pointer">IBM</span>
                                <span className="text-3xl font-bold text-blue-500/50 hover:text-blue-500 transition-colors duration-300 cursor-pointer">PHILIPS</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Product / Video Section */}
            <section className="py-24 bg-background overflow-hidden relative">
                {/* Premium Background Effects */}
                <div className="absolute right-0 top-1/2 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 -z-10"></div>

                <div className="container grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative aspect-[4/5] bg-muted/50 rounded-2xl overflow-hidden group shadow-2xl ring-1 ring-border"
                    >
                        {/* Video Player */}
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover"
                            poster="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop"
                        >
                            <source src="https://cdn.coverr.co/videos/coverr-typing-on-a-laptop-keyboard-4566/1080p.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                        <div className="absolute inset-x-8 bottom-12 text-white font-black text-3xl md:text-4xl uppercase leading-tight drop-shadow-md z-10">
                            Master the Art of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Remote Work</span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="inline-block">
                            <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20">
                                Premium Access
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                            Find genuine remote jobs at top companies instantly.
                        </h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Unlock unlimited access to our curated list of 100% verified job openings. No scams, no spam, just real career growth.
                        </p>

                        <div className="p-6 rounded-2xl bg-gradient-to-br from-background to-muted border border-border/50 shadow-sm">
                            <div className="flex items-end gap-3 mb-2">
                                <span className="text-4xl font-bold text-foreground">₹499</span>
                                <span className="text-lg font-medium text-muted-foreground mb-1">+ GST</span>
                                <span className="text-xl text-muted-foreground/60 line-through decoration-destructive/50 decoration-2 mb-1 ml-2">₹1,999</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-green-600 font-bold bg-green-50 w-fit px-3 py-1 rounded-full border border-green-100">
                                <CheckCircle2 className="w-4 h-4" /> Limited Time Offer
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-amber-500">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="fill-amber-500 w-5 h-5" />)}
                            <span className="text-muted-foreground ml-2 font-medium">Rated 4.9/5 by 2,234 users</span>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/premium" className="w-full sm:w-auto">
                                <Button size="lg" className="w-full h-16 text-lg font-bold px-10 rounded-xl shadow-xl shadow-blue-600/20">
                                    Get Premium Access
                                </Button>
                            </Link>
                            <Link href="/details" className="w-full sm:w-auto">
                                <Button variant="ghost" className="w-full h-16 text-lg font-medium text-muted-foreground hover:bg-muted">
                                    View details <ArrowRight className="w-5 h-5 ml-2" />
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>



            {/* Resources Section - Added for Credibility */}
            <section className="py-24 bg-background border-t border-border">
                <div className="container space-y-12">
                    <div className="text-center max-w-2xl mx-auto space-y-4">
                        <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200 px-4 py-1 text-sm rounded-full pointer-events-none">Career Growth</Badge>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">Resources to help you land the job</h2>
                        <p className="text-muted-foreground text-lg">Detailed guides and expert advice to fast-track your remote career.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "The Ultimate Resume Guide", category: "Resume", image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=500&auto=format&fit=crop", link: "/resources/resume-guide" },
                            { title: "Acing the Remote Interview", category: "Interview", image: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=500&auto=format&fit=crop", link: "/resources/interview-tips" },
                            { title: "Top 10 Remote Work Tools", category: "Productivity", image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=500&auto=format&fit=crop", link: "/resources/remote-tools" }
                        ].map((resource, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="group cursor-pointer"
                            >
                                <Link href={resource.link}>
                                    <div className="overflow-hidden rounded-xl mb-4">
                                        <div className="aspect-video bg-muted relative">
                                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${resource.image})` }}></div>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-sm font-semibold text-primary uppercase tracking-wide">{resource.category}</p>
                                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{resource.title}</h3>
                                        <p className="text-muted-foreground">Read article <ArrowRight className="inline w-4 h-4 ml-1 -mt-0.5 group-hover:translate-x-1 transition-transform" /></p>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final Call to Action - Attractive Gradient */}
            <section className="py-24 text-center relative overflow-hidden bg-white dark:bg-black transition-colors duration-300">
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-100/50 via-white to-white dark:from-purple-900/50 dark:via-zinc-900 dark:to-black opacity-80 -z-10"></div>

                {/* Decorative Circles */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 dark:bg-purple-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse-slow"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

                <div className="container space-y-8 relative z-10">
                    <h2 className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white tracking-tight drop-shadow-sm dark:drop-shadow-lg">
                        Start Your Remote Journey
                    </h2>
                    <p className="text-zinc-600 dark:text-zinc-300 text-xl max-w-2xl mx-auto font-medium leading-relaxed">
                        Join 100,000+ professionals who have found freedom and flexibility with GetRemote.
                    </p>
                    <div className="pt-8">
                        <Link href="/jobs">
                            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-12 h-16 text-xl rounded-full font-bold shadow-2xl shadow-purple-200 dark:shadow-purple-900/50 transition-all hover:scale-105 border border-white/10">
                                Browse Open Roles 🚀
                            </Button>
                        </Link>
                    </div>

                    {/* Trust Badges - Adaptive Version */}
                    <div className="pt-16 flex flex-wrap justify-center items-center gap-8 opacity-90 px-4">
                        <div className="flex items-center gap-3 bg-white/60 dark:bg-white/5 backdrop-blur-sm px-6 py-3 rounded-full border border-purple-100 dark:border-white/10 shadow-lg hover:shadow-xl hover:bg-white/80 dark:hover:bg-white/10 transition-all">
                            <Rocket className="w-6 h-6 text-orange-500 dark:text-orange-400" strokeWidth={2.5} />
                            <div className="flex flex-col text-left">
                                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 uppercase font-bold tracking-wider">DPIIT Recognized</span>
                                <span className="font-bold text-zinc-900 dark:text-white text-lg leading-none">#startupindia</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 bg-white/60 dark:bg-white/5 backdrop-blur-sm px-6 py-3 rounded-full border border-purple-100 dark:border-white/10 shadow-lg hover:shadow-xl hover:bg-white/80 dark:hover:bg-white/10 transition-all">
                            <Award className="w-6 h-6 text-yellow-500 dark:text-yellow-400" strokeWidth={2.5} />
                            <div className="flex flex-col text-left leading-none">
                                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-bold tracking-wider uppercase mb-1">Product Hunt</span>
                                <span className="font-bold text-zinc-900 dark:text-white text-lg">#1 Product of the Day</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="hidden">
                <Badge />
            </div>

        </div>
    )
}
