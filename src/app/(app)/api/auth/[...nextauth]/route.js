import { createDBConn } from "@/lib/createDBConn";
import User from "@/schemas/userSchema";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

export const authOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "email", type: "text", placeholder: "enter email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const { email, password } = credentials || {};
        if (!email || !password) return null;

        try {
          await createDBConn();
          const user = await User.findOne(
            { email: email.trim(), password },
            "email displayName userType"
          ).lean();

          if (!user) {
            return null;
          }

          return {
            id: user._id.toString(),
            _id: user._id.toString(),
            email: user.email,
            name: user.displayName,
            displayName: user.displayName,
            userType: user.userType || "general",
          };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google" && user?.email) {
        try {
          await createDBConn();
          const existing = await User.findOne({ email: user.email }).lean();
          if (!existing) {
            await User.create({
              email: user.email,
              displayName: user.name || "VitaCare Member",
              password: `google-oauth-${Date.now()}`,
              userType: "general",
            });
          }
        } catch (err) {
          console.error("Google signIn DB sync error:", err);
        }
      }
      return true;
    },

    async jwt({ token, account, user }) {
      if (account?.provider) {
        token.provider = account.provider;
      }

      if (user) {
        token.id = user._id || user.id;
        token.email = user.email;
        token.name = user.name || user.displayName || token.name;
        token.displayName = user.displayName || user.name || token.displayName;
        token.image = user.image || token.image || null;
        token.userType = user.userType || token.userType || "general";

        if (account?.provider === "google" && user.email) {
          try {
            await createDBConn();
            const dbUser = await User.findOne({ email: user.email }).lean();
            if (dbUser) {
              token.id = dbUser._id.toString();
              token.displayName = dbUser.displayName || user.name;
              token.name = dbUser.displayName || user.name;
              token.userType = dbUser.userType || "general";
            }
          } catch (err) {
            console.error("JWT DB lookup error:", err);
          }
        }
      }

      return token;
    },

    async session({ session, token }) {
      session.provider = token.provider;
      session.user = {
        id: token.id,
        name: token.name || token.displayName || "VitaCare Member",
        displayName: token.displayName || token.name || "VitaCare Member",
        email: token.email,
        image: token.image || null,
        userType: token.userType || "general",
      };
      return session;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
