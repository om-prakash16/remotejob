import NextAuth, { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

// Force env setup for Dev (Fixes Server Error when .env is missing)
if (!process.env.NEXTAUTH_URL) {
    process.env.NEXTAUTH_URL = "http://localhost:3000";
}
if (!process.env.NEXTAUTH_SECRET) {
    process.env.NEXTAUTH_SECRET = "super-secret-key-fix-for-dev";
}

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email", placeholder: "admin@example.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials, req) {
                // Mock Auth Logic
                if (!credentials?.email || !credentials?.password) return null

                const UserRole = credentials.email.includes("admin") ? "ADMIN" : "USER"

                const user = {
                    id: UserRole === "ADMIN" ? "1" : "2",
                    name: UserRole === "ADMIN" ? "Admin User" : "Regular User",
                    email: credentials.email,
                    role: UserRole,
                    image: "https://github.com/shadcn.png"
                }

                return user
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = (user as any).role
            }
            return token
        },
        async session({ session, token }) {
            if (session.user) {
                (session.user as any).role = token.role
            }
            return session
        }
    },
    pages: {
        signIn: '/login', // Custom login page
    },
    secret: "super-secret-key-fix-for-dev", // Added explicit secret to resolve server error
}
