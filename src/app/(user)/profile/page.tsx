"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useSession } from "next-auth/react"

export default function ProfilePage() {
    const { data: session } = useSession()

    return (
        <div className="container max-w-2xl py-8">
            <div className="space-y-6">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Profile</h2>
                    <p className="text-muted-foreground">
                        Manage your public profile and account settings.
                    </p>
                </div>
                <Separator />

                <div className="flex flex-col gap-8">
                    <div className="flex items-center gap-x-6">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src={session?.user?.image || ""} />
                            <AvatarFallback>{session?.user?.name?.[0]}</AvatarFallback>
                        </Avatar>
                        <Button variant="outline" size="sm">Change Avatar</Button>
                    </div>

                    <div className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Display Name</Label>
                            <Input id="name" defaultValue={session?.user?.name || ""} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" defaultValue={session?.user?.email || ""} disabled />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="bio">Bio</Label>
                            <Textarea placeholder="Tell us about yourself" className="resize-none" />
                            <p className="text-[0.8rem] text-muted-foreground">
                                You can @mention other users and organizations to link to them.
                            </p>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="urls">URLs</Label>
                            <Input id="urls" placeholder="https://example.com" />
                            <p className="text-[0.8rem] text-muted-foreground">
                                Add links to your website, blog, or social media profiles.
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <Button>Update Profile</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
