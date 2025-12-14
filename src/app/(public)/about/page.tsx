"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Rocket, Users, Globe, Target, Heart, Zap, Shield, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export default function AboutPage() {
    return (
        <div className="bg-background min-h-screen overflow-hidden">
            {/* Hero Section */}
            <section className="relative py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2"></div>
                </div>
                <div className="container px-4 text-center space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-4 py-1.5 text-sm rounded-full mb-6 pointer-events-none">
                            Our Story
                        </Badge>
                        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-foreground leading-[1.1] mb-6">
                            Bridging Talent <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Without Borders</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            We believe that where you live shouldn't dictate your career potential. We're building the infrastructure for the global remote workforce.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-20 bg-muted/30 border-y border-border">
                <div className="container px-4">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-3xl overflow-hidden bg-white shadow-2xl relative z-10">
                                {/* Indian Tech Office Image */}
                                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop" alt="GetRemote Bangalore Office" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                                <div className="absolute bottom-8 left-8 text-white">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                        <p className="text-sm font-medium text-green-400 uppercase tracking-wider">Live Hub</p>
                                    </div>
                                    <p className="font-bold text-3xl">Indiranagar, Bangalore</p>
                                    <p className="text-white/80 text-lg">Building for the world, from India 🇮🇳</p>
                                </div>
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-orange-600/10 rounded-full blur-3xl -z-10"></div>
                        </motion.div>

                        <div className="space-y-8">
                            <h2 className="text-4xl font-bold text-foreground">Empowering Indian Talent</h2>
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-orange-100 flex-shrink-0 flex items-center justify-center">
                                        <Target className="w-6 h-6 text-orange-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">World-Class Skills, Local Wages? No More.</h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            Indian developers and designers are among the best in the world. We ensure you get paid global standards (USD/EUR), not just "market rate" in rupees.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-green-100 flex-shrink-0 flex items-center justify-center">
                                        <Zap className="w-6 h-6 text-green-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">Beat the Traffic</h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            Why spend 3 hours in Bangalore traffic? We connect you with verified remote-first companies so you can work from Manali, Goa, or your home.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Grid */}
            <section className="py-24">
                <div className="container px-4">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-4xl font-bold mb-4">Made in India, for the World</h2>
                        <p className="text-muted-foreground text-lg">Core values that drive our mission to put Indian talent on the global map.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: Shield, title: "Zero Scams", text: "We verify every international posting to ensure it's not a data-harvesting trap.", color: "bg-blue-50 text-blue-600" },
                            { icon: Heart, title: "Relationship First", text: "We help you negotiate salaries and contracts with US/EU employers.", color: "bg-red-50 text-red-600" },
                            { icon: Globe, title: "Global Access", text: "Direct access to Y-Combinator startups and Fortune 500s hiring remotely.", color: "bg-indigo-50 text-indigo-600" }
                        ].map((value, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="h-full border-border/50 shadow-sm hover:shadow-xl transition-all duration-300">
                                    <CardContent className="p-8 space-y-4">
                                        <div className={`w-14 h-14 rounded-2xl ${value.color} flex items-center justify-center`}>
                                            <value.icon className="w-7 h-7" />
                                        </div>
                                        <h3 className="text-2xl font-bold">{value.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed">{value.text}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section with Gradient */}
            <section className="py-20 bg-blue-600 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                <div className="container px-4 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { label: "Indian Remote Workers", value: "120K+" },
                            { label: "Crores in Salaries Generated", value: "₹500Cr+" },
                            { label: "Partner Companies", value: "850+" },
                            { label: "Cities Covered", value: "54" }
                        ].map((stat, i) => (
                            <div key={i} className="space-y-2">
                                <div className="text-4xl md:text-6xl font-black tracking-tighter">{stat.value}</div>
                                <div className="text-blue-200 font-medium uppercase tracking-widest text-sm">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-24 bg-background">
                <div className="container px-4">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <Badge variant="outline" className="mb-4">Leadership</Badge>
                        <h2 className="text-4xl font-bold mb-4">Meet the Builders</h2>
                        <p className="text-muted-foreground text-lg">A team of passionate creators from Bangalore, Mumbai, and Delhi.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: "Arjun Verma", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500&auto=format&fit=crop" },
                            { name: "Priya Sharma", role: "Head of Product", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=500&auto=format&fit=crop" },
                            { name: "Rohan Gupta", role: "CTO", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500&auto=format&fit=crop" },
                            { name: "Sarah Lee", role: "Head of Success", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=500&auto=format&fit=crop" }
                        ].map((member, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group text-center space-y-4"
                            >
                                <div className="relative mx-auto w-48 h-48 rounded-full overflow-hidden border-4 border-muted group-hover:border-blue-500 transition-colors duration-300">
                                    <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-xl font-bold">{member.name}</h3>
                                    <p className="text-blue-600 font-medium">{member.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-slate-950 text-white text-center">
                <div className="container max-w-3xl space-y-8">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight">Ready to find work that values your skills, not your location?</h2>
                    <div className="flex justify-center gap-4 pt-4">
                        <Link href="/jobs">
                            <Button size="lg" className="h-14 px-8 text-lg font-bold rounded-full bg-white text-slate-950 hover:bg-slate-200">
                                Browse Jobs
                            </Button>
                        </Link>
                        <Link href="/signup">
                            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold rounded-full border-slate-700 hover:bg-slate-800 text-white">
                                Create Account
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    )
}
