import NextAuth from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      email?: string | null
      name?: string | null
      image?: string | null
      username?: string
      phone?: string
      role?: string
      roles?: string[]
      session_id?: string
    }
  }

  interface User {
    email?: string | null
    name?: string | null
    image?: string | null
    username?: string
    phone?: string
    role?: string
    roles?: string[]
    session_id?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    email?: string | null
    username?: string
    phone?: string
    name?: string | null
    role?: string
    roles?: string[]
    session_id?: string
  }
}
