import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/shared/Footer"
import PageTransition from "@/components/shared/PageTransition"

export function PortalLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                <PageTransition>
                    {children}
                </PageTransition>
            </main>
            <Footer />
        </div>
    )
}
