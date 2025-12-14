import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-background py-16 border-t border-border">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-32 text-center md:text-left">
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-foreground">Resources</h3>
                        <div className="flex flex-col space-y-4 text-muted-foreground">
                            <Link href="/jobs" className="hover:text-primary transition-colors">
                                Find Your Remote Job
                            </Link>
                            <Link href="/reviews" className="hover:text-primary transition-colors">
                                Customer Reviews
                            </Link>
                            <Link href="/about" className="hover:text-primary transition-colors">
                                Our Story
                            </Link>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-foreground">Contact Us</h3>
                        <div className="flex flex-col space-y-4 text-muted-foreground">
                            <Link href="/contact" className="hover:text-primary transition-colors">
                                Contact Us
                            </Link>
                            <Link href="/faq" className="hover:text-primary transition-colors">
                                FAQ
                            </Link>
                            <Link href="/terms" className="hover:text-primary transition-colors">
                                Terms & Policy
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="mt-16 flex justify-center items-center gap-6">
                    <Link href="#" className="text-foreground hover:text-primary transition-colors">
                        <Facebook className="w-5 h-5" />
                    </Link>
                    <Link href="#" className="text-foreground hover:text-primary transition-colors">
                        <Instagram className="w-5 h-5" />
                    </Link>
                </div>

                <div className="mt-8 text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} GetRemote. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
