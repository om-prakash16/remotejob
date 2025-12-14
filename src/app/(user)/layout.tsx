import { PortalLayout } from "@/components/layouts/PortalLayout"

export default function UserLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <PortalLayout>{children}</PortalLayout>
}
