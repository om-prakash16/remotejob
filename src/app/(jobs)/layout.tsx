import { PortalLayout } from "@/components/layouts/PortalLayout"

export default function JobsLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <PortalLayout>{children}</PortalLayout>
}
