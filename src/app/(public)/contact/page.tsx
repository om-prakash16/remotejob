import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone } from "lucide-react"

export default function ContactPage() {
    return (
        <div className="bg-background min-h-screen py-20">
            <div className="container max-w-6xl">
                <div className="grid lg:grid-cols-2 gap-20">
                    <div className="space-y-10">
                        <div>
                            <h1 className="text-5xl font-black text-foreground mb-6">Get in Touch</h1>
                            <p className="text-xl text-muted-foreground">
                                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <Mail className="w-6 h-6 text-primary mt-1" />
                                <div>
                                    <h3 className="font-bold text-lg">Email</h3>
                                    <p className="text-muted-foreground">support@getremote.io</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-primary mt-1" />
                                <div>
                                    <h3 className="font-bold text-lg">Phone</h3>
                                    <p className="text-muted-foreground">+91 91384 31237</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-primary mt-1" />
                                <div>
                                    <h3 className="font-bold text-lg">Office</h3>
                                    <p className="text-muted-foreground">Mullana-Ambala, Haryana, India</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card border border-border p-10 rounded-3xl shadow-sm">
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">First Name</label>
                                    <Input placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Last Name</label>
                                    <Input placeholder="Doe" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Email</label>
                                <Input type="email" placeholder="john@example.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Message</label>
                                <Textarea placeholder="How can we help you?" className="min-h-[150px]" />
                            </div>
                            <Button className="w-full text-lg h-12">Send Message</Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
