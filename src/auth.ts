import NextAuth from "next-auth"
import Google from "next-auth/providers/google"

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [Google],
    theme: {
        logo: "https://next-auth.js.org/img/logo/logo-sm.png", // Use default or custom logo
    },
})
