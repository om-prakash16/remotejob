"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const jobFormSchema = z.object({
    title: z.string().min(2, "Title must be at least 2 characters."),
    company: z.string().min(1, "Company is required."),
    location: z.string().min(1, "Location is required."),
    type: z.string().min(1, "Job type is required."),
    category: z.string().min(1, "Category is required."),
    level: z.string().min(1, "Level is required."),
    salary: z.string().optional(),
    description: z.string().min(10, "Description must be at least 10 characters."),
    requirements: z.string().optional(), // Comma separated for demo
})

import { useRouter } from "next/navigation"
import { useAppStore } from "@/lib/store"

export default function CreateJobPage() {
    const router = useRouter()
    const { addJob } = useAppStore()

    const form = useForm<z.infer<typeof jobFormSchema>>({
        resolver: zodResolver(jobFormSchema),
        defaultValues: {
            title: "",
            company: "",
            location: "Remote",
        },
    })

    function onSubmit(values: z.infer<typeof jobFormSchema>) {
        const newJob = {
            id: `job-${Date.now()}`,
            title: values.title,
            company: values.company,
            location: values.location,
            type: values.type,
            salary: values.salary || "N/A",
            postedAt: "Just now",
            requirements: values.requirements ? values.requirements.split(',').map(s => s.trim()) : [],
            level: values.level,
            category: values.category,
            description: values.description,
            logo: "https://github.com/shadcn.png", // Mock logo for now
            isNew: true,
            color: "bg-purple-100" // Default flair
        }

        addJob(newJob)
        router.push("/admin/jobs")
    }

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium">Create New Job</h3>
                <p className="text-sm text-muted-foreground">
                    Post a new job opportunity.
                </p>
            </div>
            <Separator />

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <Tabs defaultValue="details" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
                            <TabsTrigger value="details">Job Details</TabsTrigger>
                            <TabsTrigger value="description">Description & Requirements</TabsTrigger>
                        </TabsList>

                        <TabsContent value="details">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Basic Information</CardTitle>
                                    <CardDescription>Key details about the role.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <FormField
                                        control={form.control}
                                        name="title"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Job Title</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="e.g. Senior Frontend Engineer" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="company"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Company</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select company" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="TechCorp">TechCorp</SelectItem>
                                                            <SelectItem value="Designify">Designify</SelectItem>
                                                            <SelectItem value="API First">API First</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="location"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Location</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="e.g. Remote (Worldwide)" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="type"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Type</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select type" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="Full-time">Full-time</SelectItem>
                                                            <SelectItem value="Part-time">Part-time</SelectItem>
                                                            <SelectItem value="Contract">Contract</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="level"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Level</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select level" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="Senior">Senior</SelectItem>
                                                            <SelectItem value="Mid">Mid</SelectItem>
                                                            <SelectItem value="Entry">Entry</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="category"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Category</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select category" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="Engineering">Engineering</SelectItem>
                                                            <SelectItem value="Design">Design</SelectItem>
                                                            <SelectItem value="Product">Product</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <FormField
                                        control={form.control}
                                        name="salary"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Salary Range (Optional)</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="e.g. $100k - $120k" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="description">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Role Description</CardTitle>
                                    <CardDescription>Detailed information about the job.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <FormField
                                        control={form.control}
                                        name="description"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Description</FormLabel>
                                                <FormControl>
                                                    <Textarea
                                                        placeholder="We are looking for..."
                                                        className="h-32"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="requirements"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Requirements (Comma separated)</FormLabel>
                                                <FormControl>
                                                    <Textarea
                                                        placeholder="React, TypeScript, Next.js..."
                                                        className="h-20"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <div className="flex justify-end space-x-2">
                                        <Button variant="outline" asChild>
                                            <Link href="/admin/jobs">Cancel</Link>
                                        </Button>
                                        <Button type="submit">Create Job</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </form>
            </Form>
        </div>
    )
}
