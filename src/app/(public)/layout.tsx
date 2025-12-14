import { PortalLayout } from "@/components/layouts/PortalLayout"

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <PortalLayout>{children}</PortalLayout>
}
