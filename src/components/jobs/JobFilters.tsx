"use client"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"

export function JobFilters() {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="mb-4 text-lg font-semibold tracking-tight">Filters</h3>
                <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-muted-foreground">
                    Clear all
                </Button>
            </div>
            <Separator />

            <div className="space-y-4">
                <h4 className="text-sm font-medium">Job Type</h4>
                <div className="space-y-2">
                    {["Full-time", "Part-time", "Contract", "Freelance"].map((type) => (
                        <div key={type} className="flex items-center space-x-2">
                            <Checkbox id={`type-${type}`} />
                            <Label htmlFor={`type-${type}`} className="text-sm font-normal">{type}</Label>
                        </div>
                    ))}
                </div>
            </div>
            <Separator />

            <div className="space-y-4">
                <h4 className="text-sm font-medium">Experience Level</h4>
                <div className="space-y-2">
                    {["Entry Level", "Mid Level", "Senior", "Lead", "Manager"].map((level) => (
                        <div key={level} className="flex items-center space-x-2">
                            <Checkbox id={`level-${level}`} />
                            <Label htmlFor={`level-${level}`} className="text-sm font-normal">{level}</Label>
                        </div>
                    ))}
                </div>
            </div>
            <Separator />

            <div className="space-y-4">
                <h4 className="text-sm font-medium">Category</h4>
                <ScrollArea className="h-48 pr-4">
                    <div className="space-y-2">
                        {["Engineering", "Design", "Product", "Marketing", "Sales", "Customer Support", "Finance", "HR"].map((cat) => (
                            <div key={cat} className="flex items-center space-x-2">
                                <Checkbox id={`cat-${cat}`} />
                                <Label htmlFor={`cat-${cat}`} className="text-sm font-normal">{cat}</Label>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </div>
        </div>
    )
}
