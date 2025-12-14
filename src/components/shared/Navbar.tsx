"use client"

import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Briefcase, Menu } from "lucide-react"
import { ModeToggle } from "@/components/shared/ModeToggle"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"

export function Navbar() {
    const { data: session } = useSession()

    return (
        <nav className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
            <div className="container flex h-20 items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    {/* Logo Icon */}
                    <div className="bg-primary/10 p-2 rounded-xl">
                        <Briefcase className="h-6 w-6 text-primary" strokeWidth={2.5} />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-foreground">GetRemote</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8 text-[15px] font-medium text-muted-foreground">
                    <Link href="/jobs" className="hover:text-primary transition-colors">
                        Find Remote Jobs 💻
                    </Link>
                    <Link href="/reviews" className="hover:text-primary transition-colors">
                        Customer Reviews 🩷
                    </Link>
                    <Link href="/about" className="hover:text-primary transition-colors">
                        Our Story 👩‍💻
                    </Link>
                    {!session && (
                        <Link href="/login" className="hover:text-primary transition-colors text-primary font-semibold">
                            Sign in 🔑
                        </Link>
                    )}
                </div>

                {/* Mobile Navigation */}
                <div className="flex md:hidden items-center gap-2">
                    <ModeToggle />
                    {session ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src={session.user?.image || ""} alt={session.user?.name || ""} />
                                        <AvatarFallback>{session.user?.name?.[0]}</AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem asChild>
                                    <Link href="/profile">Profile</Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => signOut()}>
                                    Log out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : null}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="-mr-2">
                                <Menu className="h-6 w-6" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                            <SheetHeader>
                                <SheetTitle className="text-left flex items-center gap-2">
                                    <div className="bg-primary/10 p-1.5 rounded-lg">
                                        <Briefcase className="h-5 w-5 text-primary" strokeWidth={2.5} />
                                    </div>
                                    GetRemote
                                </SheetTitle>
                            </SheetHeader>
                            <div className="flex flex-col gap-6 mt-8">
                                <div className="flex flex-col space-y-4">
                                    <Link href="/jobs" className="flex items-center gap-2 text-lg font-medium text-muted-foreground hover:text-primary transition-colors p-2 rounded-md hover:bg-muted">
                                        Find Remote Jobs 💻
                                    </Link>
                                    <Link href="/reviews" className="flex items-center gap-2 text-lg font-medium text-muted-foreground hover:text-primary transition-colors p-2 rounded-md hover:bg-muted">
                                        Customer Reviews 🩷
                                    </Link>
                                    <Link href="/about" className="flex items-center gap-2 text-lg font-medium text-muted-foreground hover:text-primary transition-colors p-2 rounded-md hover:bg-muted">
                                        Our Story 👩‍💻
                                    </Link>
                                </div>

                                <div className="border-t pt-6">
                                    {!session ? (
                                        <Link href="/login">
                                            <Button className="w-full text-base font-semibold" size="lg">
                                                Sign in 🔑
                                            </Button>
                                        </Link>
                                    ) : (
                                        <Button variant="destructive" className="w-full justify-start" onClick={() => signOut()}>
                                            Log out
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>

                {/* Desktop User Menu */}
                <div className="hidden md:flex items-center gap-4">
                    <ModeToggle />
                    {session ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                                    <Avatar className="h-9 w-9">
                                        <AvatarImage src={session.user?.image || ""} alt={session.user?.name || ""} />
                                        <AvatarFallback>{session.user?.name?.[0]}</AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end" forceMount>
                                <div className="flex items-center justify-start gap-2 p-2">
                                    <div className="flex flex-col space-y-1 leading-none">
                                        {session.user?.name && <p className="font-medium">{session.user.name}</p>}
                                        {session.user?.email && (
                                            <p className="w-[200px] truncate text-sm text-muted-foreground">
                                                {session.user.email}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <DropdownMenuSeparator />
                                {session.user?.role === "ADMIN" && (
                                    <DropdownMenuItem asChild>
                                        <Link href="/admin">Admin Dashboard</Link>
                                    </DropdownMenuItem>
                                )}
                                <DropdownMenuItem asChild>
                                    <Link href="/profile">Profile</Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/saved">Saved Jobs</Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    className="cursor-pointer text-destructive focus:text-destructive"
                                    onClick={() => signOut({ callbackUrl: "/" })}
                                >
                                    Log out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : null}
                </div>
            </div>
        </nav>
    )
}
