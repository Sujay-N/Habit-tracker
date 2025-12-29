'use client';

import { signIn, signOut, useSession } from "next-auth/react"

export default function UserHeader() {
    const { data: session } = useSession()

    if (!session?.user) {
        return (
            <button
                onClick={() => signIn("google")}
                className="text-sm font-medium text-purple-300 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:border-purple-500/50"
            >
                Sign In with Google
            </button>
        )
    }

    return (
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
                {session.user.image && (
                    <img
                        src={session.user.image}
                        alt="User Avatar"
                        className="w-8 h-8 rounded-full border border-purple-500/50"
                    />
                )}
                <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium text-white">{session.user.name}</p>
                    <p className="text-xs text-gray-400">{session.user.email}</p>
                </div>
            </div>
            <button
                onClick={() => signOut()}
                className="text-xs text-gray-500 hover:text-red-400 transition-colors"
            >
                Sign Out
            </button>
        </div>
    )
}
