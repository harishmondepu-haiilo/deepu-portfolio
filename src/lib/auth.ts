import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

// Load default admin credentials from env. In production, these should be properly secured.
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@bindu.dev";
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || bcrypt.hashSync("Laksh@123", 10);

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Admin Login",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "admin@bindu.dev" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          console.log("[AUTH] Missing email or password");
          return null;
        }

        console.log("[AUTH] Login attempt:", credentials.email);
        console.log("[AUTH] ADMIN_EMAIL:", ADMIN_EMAIL);
        console.log("[AUTH] Email match:", credentials.email === ADMIN_EMAIL);
        console.log("[AUTH] Hash exists:", !!ADMIN_PASSWORD_HASH);
        console.log("[AUTH] Hash length:", ADMIN_PASSWORD_HASH?.length);
        console.log("[AUTH] Hash preview:", ADMIN_PASSWORD_HASH?.substring(0, 10));

        if (credentials.email === ADMIN_EMAIL) {
          const isValid = await bcrypt.compare(credentials.password, ADMIN_PASSWORD_HASH);
          console.log("[AUTH] Password valid:", isValid);

          if (isValid) {
            return {
              id: "admin-1",
              name: "Bindu Admin",
              email: ADMIN_EMAIL,
              role: "admin",
            };
          }
        }
        
        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 Days
  },
  pages: {
    signIn: "/admin/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
};
