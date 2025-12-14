import { JobCard } from "@/components/jobs/JobCard"
import { MOCK_JOBS } from "@/services/mockData"

export default function SavedJobsPage() {
    // Mock saved jobs by taking first 2 items
    const savedJobs = MOCK_JOBS.slice(0, 2)

    return (
        <div className="container py-8">
            <h1 className="text-3xl font-bold tracking-tight mb-6">Saved Jobs</h1>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {savedJobs.length > 0 ? (
                    savedJobs.map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-12 text-muted-foreground">
                        No saved jobs found.
                    </div>
                )}
            </div>
        </div>
    )
}
