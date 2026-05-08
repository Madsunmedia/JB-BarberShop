import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Admin Login",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "admin@jbbarbershop.ca" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const adminEmail = process.env.ADMIN_EMAIL || "ijbbarbershop@gmail.com";
        const adminPass = process.env.ADMIN_PASSWORD || "set-a-strong-password-here";

        if (credentials.email === adminEmail && credentials.password === adminPass) {
          return { id: "1", name: "Admin (Jeet)", email: adminEmail };
        }

        return null; // Invalid credentials
      }
    })
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/admin/login", 
  },
  secret: process.env.NEXTAUTH_SECRET,
};
