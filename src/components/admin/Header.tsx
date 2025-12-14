"use client"

import { ModeToggle } from "@/components/shared/ModeToggle"
import { UserNav } from "@/components/admin/UserNav"
import { MobileSidebar } from "@/components/admin/MobileSidebar"

export function AdminHeader() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
            <div className="flex h-14 items-center px-4 gap-4">
                <div className="md:hidden">
                    <MobileSidebar />
                </div>

                <div className="flex-1" />

                <div className="flex items-center gap-2">
                    <ModeToggle />
                    <UserNav />
                </div>
            </div>
        </header>
    )
}
